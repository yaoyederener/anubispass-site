/* AnubisPass — 阿努比斯上链护照
   Pure static, zero-dependency interactive logic.
   Verified facts version: 2026-12-31
   RPC order is hard-coded: official Anubis RPCs first, rpc.ailgns.dev strictly last as fallback.
*/
(function () {
  'use strict';

  var CHAIN_ID = 6714;
  var HEX_ID = '0x1a3a';
  var CHAIN_NAME = 'Anubis Chain';
  var GAS_TOKEN = 'DAI';
  var GAS_DECIMALS = 18;
  var GAS_PER_TX = 0.5; // Conservative reserve estimate, not an official quote
  var CNH_MINIMUM = 1500;

  var RPCS = [
    'https://rpc.anubispace.org',
    'https://rpc4.anubispace.org',
    'https://rpc2.anubispace.org',
    'https://rpc3.anubispace.org',
    'https://rpc.ailgns.dev'
  ];

  var RPC_META = [
    { role: '官方主 RPC · 第 1 顺位', hint: '第 1 顺位 · 官方主 RPC' },
    { role: '官方 RPC · 第 2 顺位', hint: '第 2 顺位 · 官方 RPC' },
    { role: '官方 RPC · 第 3 顺位', hint: '第 3 顺位 · 官方 RPC' },
    { role: '官方 RPC · 第 4 顺位', hint: '第 4 顺位 · 官方 RPC' },
    { role: '最后兜底 · 非官方优先', hint: '最后兜底 · 仅在官方 RPC 均不可用时使用' }
  ];

  var state = {
    wallet: 'MetaMask',
    rpc: RPCS[0],
    lastReport: ''
  };

  function $(id) {
    return document.getElementById(id);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function fmtNum(n) {
    if (!isFinite(n)) return '—';
    return (Math.round(n * 100) / 100).toLocaleString('zh-CN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 2
    });
  }

  function setMsg(id, text, isError) {
    var node = $(id);
    if (!node) return;
    node.textContent = text || '';
    node.classList.toggle('error', !!isError);
    node.classList.toggle('ok', !!text && !isError);
  }

  function copyText(text, successMsg, failMsg, msgId) {
    if (!text) return Promise.resolve(false);
    function done(ok) {
      if (msgId) setMsg(msgId, ok ? successMsg : failMsg, !ok);
      return ok;
    }
    if (navigator.clipboard && window.isSecureContext !== false && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () { return done(true); }).catch(function () {
        return fallbackCopy(text).then(done);
      });
    }
    return fallbackCopy(text).then(done);
  }

  function fallbackCopy(text) {
    return new Promise(function (resolve) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        ta.style.left = '-9999px';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        resolve(!!ok);
      } catch (e) {
        resolve(false);
      }
    });
  }

  function buildConfig() {
    return {
      chainId: CHAIN_ID,
      hexChainId: HEX_ID,
      chainName: CHAIN_NAME,
      nativeCurrency: { name: GAS_TOKEN, symbol: GAS_TOKEN, decimals: GAS_DECIMALS },
      rpcUrl: state.rpc,
      rpcUrls: [state.rpc],
      blockExplorerUrl: 'https://ailgns.dev/?from=anubispass#/scan',
      wallet: state.wallet
    };
  }

  function buildAddParams() {
    return [{
      chainId: HEX_ID,
      chainName: CHAIN_NAME,
      nativeCurrency: { name: GAS_TOKEN, symbol: GAS_TOKEN, decimals: GAS_DECIMALS },
      rpcUrls: [state.rpc],
      blockExplorerUrls: ['https://ailgns.dev/?from=anubispass#/scan']
    }];
  }

  function buildPlainConfigText() {
    var c = buildConfig();
    var lines = [
      'AnubisPass — Anubis Chain 6714 配置',
      '钱包：' + c.wallet,
      '网络名称：' + c.chainName,
      'Chain ID：' + c.chainId,
      'Hex Chain ID：' + c.hexChainId,
      'Gas 代币：' + c.nativeCurrency.symbol + ' (gasDAI) · ' + c.nativeCurrency.decimals + ' 位小数',
      'RPC URL：' + c.rpcUrl,
      '浏览器：https://ailgns.dev/?from=anubispass#/scan',
      '',
      '手动导入：钱包 → 设置 → 网络 → 添加网络 → 逐项粘贴上方字段 → 保存。',
      '安全提醒：本站永不索要私钥或助记词。'
    ];
    return lines.join('\n');
  }

  function renderConfig() {
    var cfg = buildConfig();
    var cfgRpc = $('cfgRpc');
    var cfgWallet = $('cfgWallet');
    var jsonNode = $('configJson');
    if (cfgRpc) cfgRpc.textContent = cfg.rpcUrl;
    if (cfgWallet) cfgWallet.textContent = cfg.wallet;
    if (jsonNode) {
      jsonNode.textContent = JSON.stringify({
        chainId: cfg.hexChainId,
        chainName: cfg.chainName,
        nativeCurrency: cfg.nativeCurrency,
        rpcUrls: cfg.rpcUrls,
        blockExplorerUrls: ['https://ailgns.dev/?from=anubispass#/scan']
      }, null, 2);
    }
  }

  function stampPassport(label) {
    var stamp = $('heroStamp');
    var status = $('passportStatus');
    if (stamp) {
      stamp.textContent = label || 'APPROVED ✓';
      stamp.classList.add('stamped');
      stamp.style.transform = 'rotate(-8deg)';
    }
    if (status) status.textContent = '已出发 · 配置完成 ✓';
  }

  function initWalletPicker() {
    var buttons = Array.prototype.slice.call(document.querySelectorAll('.wallet-btn'));
    if (!buttons.length) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        state.wallet = btn.getAttribute('data-wallet') || 'MetaMask';
        renderConfig();
        setMsg('walletMsg', '已选择 ' + state.wallet + '，配置单已更新为 Chain ID 6714 / 0x1a3a / DAI。');
      });
    });
  }

  function initRpcSelect() {
    var select = $('rpcSelect');
    var hint = $('rpcHint');
    if (!select) return;
    RPCS.forEach(function (url, i) {
      var opt = document.createElement('option');
      opt.value = url;
      opt.textContent = (i + 1) + '. ' + url + (i === RPCS.length - 1 ? '（最后兜底）' : '');
      select.appendChild(opt);
    });
    select.value = state.rpc;
    function sync() {
      state.rpc = select.value || RPCS[0];
      var idx = RPCS.indexOf(state.rpc);
      if (hint) hint.textContent = idx >= 0 ? RPC_META[idx].hint : '官方 RPC 优先';
      renderConfig();
    }
    select.addEventListener('change', sync);
    sync();
  }

  function initWizardActions() {
    var addBtn = $('addChainBtn');
    var copyBtn = $('copyConfigBtn');
    var copyJsonBtn = $('copyJsonBtn');

    if (addBtn) {
      addBtn.addEventListener('click', function () {
        if (!window.ethereum || typeof window.ethereum.request !== 'function') {
          setMsg('walletMsg', '未检测到浏览器钱包扩展。请先安装 ' + state.wallet + '，或使用「复制完整配置」手动导入。', true);
          return;
        }
        addBtn.disabled = true;
        setMsg('walletMsg', '正在请求 ' + state.wallet + ' 添加 Anubis Chain 6714… 请在钱包弹窗中确认。');
        window.ethereum.request({ method: 'wallet_addEthereumChain', params: buildAddParams() })
          .then(function () {
            stampPassport('APPROVED ✓');
            setMsg('walletMsg', '✓ 已提交添加请求。确认后请切换到 Anubis Chain，并准备少量 DAI 作为 Gas。');
          })
          .catch(function (err) {
            var msg = err && err.message ? err.message : '添加被取消或失败';
            setMsg('walletMsg', '添加未完成：' + msg + '。请使用「复制完整配置」手动导入，或切换下一顺位 RPC 后重试。', true);
          })
          .finally(function () { addBtn.disabled = false; });
      });
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyText(buildPlainConfigText(), '✓ 完整配置已复制，可粘贴到钱包手动导入。', '复制失败，请手动选择配置单文字复制。', 'walletMsg')
          .then(function (ok) { if (ok) stampPassport('COPIED ✓'); });
      });
    }

    if (copyJsonBtn) {
      copyJsonBtn.addEventListener('click', function () {
        var jsonNode = $('configJson');
        var text = jsonNode ? jsonNode.textContent : '';
        copyText(text, '✓ JSON 已复制。', '复制失败，请手动选择 JSON 复制。', 'walletMsg');
      });
    }
  }

  function parseNumber(id, fallback) {
    var node = $(id);
    var v = node ? parseFloat(node.value) : NaN;
    return isFinite(v) ? v : fallback;
  }

  function runCalculator() {
    var amountUsd = Math.max(0, parseNumber('amountUsd', 0));
    var heldDai = Math.max(0, parseNumber('heldDai', 0));
    var txCount = Math.min(50, Math.max(1, Math.round(parseNumber('txCount', 3) || 3)));
    var cnhAmount = Math.max(0, parseNumber('cnhAmount', 0));
    var hasDomain = !!($('hasDomain') && $('hasDomain').checked);
    var hasRealName = !!($('hasRealName') && $('hasRealName').checked);

    var suggested = txCount * GAS_PER_TX;
    var need = Math.max(0, suggested - heldDai);
    var cnhOk = cnhAmount >= CNH_MINIMUM;
    var domainOk = hasDomain && hasRealName;

    var rGas = $('rGas'); if (rGas) rGas.textContent = fmtNum(suggested) + ' DAI';
    var rNeed = $('rNeed'); if (rNeed) rNeed.textContent = need <= 0 ? '已足够 ✓' : '还需 ' + fmtNum(need) + ' DAI';
    var rCnh = $('rCnh'); if (rCnh) rCnh.textContent = cnhOk ? '达标 ✓（≥1,500 CNY）' : '未达标（需 ≥1,500 CNY）';
    var rDomain = $('rDomain'); if (rDomain) rDomain.textContent = domainOk ? '达标 ✓' : '未达标';

    var stamp = $('calcStamp');
    var verdict = $('verdict');
    var lines = [];
    lines.push('计划金额 ' + fmtNum(amountUsd) + ' USD 等值 · ' + txCount + ' 笔交易 · 建议准备 ' + fmtNum(suggested) + ' DAI gasDAI。');
    if (need > 0) {
      lines.push('⚠ Gas 不足：当前持有 ' + fmtNum(heldDai) + ' DAI，还需补足 ' + fmtNum(need) + ' DAI 后再发起交易。');
    } else {
      lines.push('✓ Gas 预留充足：当前持有 ' + fmtNum(heldDai) + ' DAI，覆盖 ' + txCount + ' 笔估算。');
    }
    if (!cnhOk) {
      lines.push('⚠ CNH 金额未达标：当前 ' + fmtNum(cnhAmount) + ' CNY，至少需要 1,500 CNY。补足后再走出金通道。');
    }
    if (!hasDomain) lines.push('⚠ 尚未自注册 .ailgns 域名：CNH 出金要求自注册域名并 1:1 实名绑定，请先完成域名注册。');
    if (hasDomain && !hasRealName) lines.push('⚠ 域名已注册但未完成 1:1 实名绑定：请先完成实名绑定，再发起 CNH 出金。');
    if (cnhOk && domainOk) lines.push('✓ CNH 体检通过：金额与域名实名均达标，可前往 https://ailgns.dev/?from=anubispass#/cnh 查看出金通道与最新维护公告。');

    var passed = need <= 0 && cnhOk && domainOk;
    if (stamp) stamp.textContent = passed ? '通过 ✓' : '待补救';
    if (verdict) {
      verdict.textContent = passed
        ? '体检通过 ✓ ' + lines.join(' ')
        : '体检结果：' + lines.join(' ');
    }
    state.lastReport = [
      'AnubisPass 体检报告 · 2027-01-02',
      '计划金额：' + fmtNum(amountUsd) + ' USD 等值',
      '交易次数：' + txCount + ' 笔（单笔预留 0.5 DAI）',
      '建议 gasDAI：' + fmtNum(suggested) + ' DAI',
      '已持有 DAI：' + fmtNum(heldDai) + ' DAI',
      '还需补足：' + (need <= 0 ? '0 DAI（已足够）' : fmtNum(need) + ' DAI'),
      'CNH 金额：' + fmtNum(cnhAmount) + ' CNY（门槛 ≥1,500 CNY）' + (cnhOk ? ' 达标' : ' 未达标'),
      '.ailgns 域名：' + (hasDomain ? '已注册' : '未注册') + ' · 实名绑定：' + (hasRealName ? '已绑定' : '未绑定'),
      '结论：' + (passed ? '通过' : '待补救'),
      '下一步：https://ailgns.dev/?from=anubispass#/cnh'
    ].join('\n');
  }

  function initCalculator() {
    var form = $('calcForm');
    if (form) form.addEventListener('submit', function (e) { e.preventDefault(); runCalculator(); });
    var copyReport = $('copyReportBtn');
    if (copyReport) {
      copyReport.addEventListener('click', function () {
        if (!state.lastReport) runCalculator();
        copyText(state.lastReport, '体检报告已复制。', '复制失败，请重试。', 'verdict');
        // verdict is overwritten by copyText message handling only if msgId used; restore after copy
        setTimeout(function () { if (state.lastReport) { /* keep report visible */ } }, 0);
      });
    }
    // Initial render so the result card is never empty on load
    runCalculator();
  }

  function renderRpcTable(rows) {
    var tbody = $('rpcBody');
    if (!tbody) return;
    tbody.innerHTML = '';
    rows.forEach(function (row) {
      var tr = document.createElement('tr');
      var tdRank = el('td', null, String(row.rank));
      var tdUrl = el('td');
      var code = el('code', 'mono', row.url);
      tdUrl.appendChild(code);
      var tdRole = el('td', null, row.role);
      var tdStatus = el('td', null, row.status);
      tdStatus.className = 'rpc-status ' + (row.statusClass || '');
      var tdLatency = el('td', null, row.latency);
      tr.appendChild(tdRank);
      tr.appendChild(tdUrl);
      tr.appendChild(tdRole);
      tr.appendChild(tdStatus);
      tr.appendChild(tdLatency);
      tbody.appendChild(tr);
    });
  }

  function initialRpcRows() {
    return RPCS.map(function (url, i) {
      return {
        rank: i + 1,
        url: url,
        role: RPC_META[i].role,
        status: '未检测',
        statusClass: 'pending',
        latency: '—'
      };
    });
  }

  function pingRpc(url, timeoutMs) {
    return new Promise(function (resolve) {
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = null;
      if (controller) {
        timer = setTimeout(function () { controller.abort(); }, timeoutMs || 6000);
      }
      var started = performance.now();
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'eth_blockNumber', params: [] }),
        signal: controller ? controller.signal : undefined
      }).then(function (res) {
        if (timer) clearTimeout(timer);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      }).then(function (data) {
        var ms = Math.round(performance.now() - started);
        if (data && typeof data.result === 'string') {
          resolve({ ok: true, ms: ms, block: parseInt(data.result, 16) });
        } else if (data && data.error) {
          resolve({ ok: false, ms: ms, error: data.error.message || 'RPC error' });
        } else {
          resolve({ ok: false, ms: ms, error: 'Unexpected response' });
        }
      }).catch(function (err) {
        if (timer) clearTimeout(timer);
        resolve({ ok: false, ms: Math.round(performance.now() - started), error: err && err.name === 'AbortError' ? '超时' : '连接失败' });
      });
    });
  }

  function initRpcPing() {
    renderRpcTable(initialRpcRows());
    var btn = $('pingBtn');
    if (!btn) return;
    btn.addEventListener('click', function () {
      btn.disabled = true;
      setMsg('pingSummary', '正在按官方优先顺序检测 5 个 RPC（只读 eth_blockNumber）…');
      var rows = initialRpcRows().map(function (r) {
        return { rank: r.rank, url: r.url, role: r.role, status: '检测中…', statusClass: 'pending', latency: '—' };
      });
      renderRpcTable(rows);

      var results = [];
      var chain = Promise.resolve();
      RPCS.forEach(function (url, i) {
        chain = chain.then(function () {
          return pingRpc(url).then(function (res) {
            results[i] = res;
            rows[i].status = res.ok ? '可用 ✓' : '不可用 ✗';
            rows[i].statusClass = res.ok ? 'ok' : 'bad';
            rows[i].latency = res.ok
              ? res.ms + ' ms · 区块 ' + res.block.toLocaleString('zh-CN')
              : res.ms + ' ms · ' + (res.error || '失败');
            renderRpcTable(rows);
          });
        });
      });
      chain.then(function () {
        var okCount = results.filter(function (r) { return r && r.ok; }).length;
        var firstOk = results.findIndex(function (r) { return r && r.ok; });
        setMsg('pingSummary', '检测完成：' + okCount + ' / 5 可用。' + (firstOk >= 0 ? '首个可用为第 ' + (firstOk + 1) + ' 顺位 ' + RPCS[firstOk] + '。' : '全部不可用，请稍后重试或检查网络。'));
        btn.disabled = false;
      });
    });
  }

  function initCopyAddresses() {
    Array.prototype.slice.call(document.querySelectorAll('.copy-addr')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var addr = btn.getAttribute('data-addr') || '';
        copyText(addr, '地址已复制：' + addr, '复制失败，请手动复制地址。', 'walletMsg')
          .then(function (ok) {
            var original = btn.textContent;
            btn.textContent = ok ? '已复制 ✓' : '复制失败';
            setTimeout(function () { btn.textContent = original; }, 1600);
          });
      });
    });
  }

  function initPrint() {
    var btn = $('printBtn');
    if (btn) btn.addEventListener('click', function () { window.print(); });
  }

  function init() {
    initWalletPicker();
    initRpcSelect();
    initWizardActions();
    initCalculator();
    initRpcPing();
    initCopyAddresses();
    initPrint();
    renderConfig();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();