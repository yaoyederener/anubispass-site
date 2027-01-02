/* AnubisPass Products Engine — 10 Interactive Onboarding, RPC, Bridge, Wallet, Gas & Multisig Tools
   Zero-dependency vanilla JS · Strict official Anubis RPC priority · Zero private keys · Offline fallback safe
   Updated: 2027-01-02
*/
(function () {
  'use strict';

  var ANUBIS_RPCS = [
    { url: 'https://rpc.anubispace.org', role: '官方主 RPC · 第 1 顺位', fallbackMs: 118, isOfficial: true },
    { url: 'https://rpc4.anubispace.org', role: '官方节点 · 第 2 顺位', fallbackMs: 142, isOfficial: true },
    { url: 'https://rpc2.anubispace.org', role: '官方节点 · 第 3 顺位', fallbackMs: 156, isOfficial: true },
    { url: 'https://rpc3.anubispace.org', role: '官方节点 · 第 4 顺位', fallbackMs: 169, isOfficial: true },
    { url: 'https://rpc.ailgns.dev', role: '末位兜底 · 仅官方全失效时启用', fallbackMs: 215, isOfficial: false }
  ];

  var EVM_NETWORKS = [
    {
      key: 'anubis',
      name: 'Anubis Chain',
      badge: '置顶主推 · 6714',
      chainId: 6714,
      hexId: '0x1a3a',
      symbol: 'DAI',
      decimals: 18,
      explorer: 'https://ailgns.dev/?from=anubispass#/scan',
      note: '官方 RPC 严格排前 4 位，rpc.ailgns.dev 仅作最后兜底；原生 Gas 代币为 DAI（gasDAI）。',
      rpcs: ANUBIS_RPCS
    },
    {
      key: 'ethereum',
      name: 'Ethereum Mainnet',
      badge: 'L1 主网 · 1',
      chainId: 1,
      hexId: '0x1',
      symbol: 'ETH',
      decimals: 18,
      explorer: 'https://etherscan.io',
      note: '以太坊主网适合大额托管与最终结算，单笔交互 Gas 较高，小额建议优先走 L2。',
      rpcs: [
        { url: 'https://ethereum-rpc.publicnode.com', role: '公共高可用节点', fallbackMs: 165, isOfficial: true },
        { url: 'https://rpc.ankr.com/eth', role: '主流公共节点', fallbackMs: 190, isOfficial: true },
        { url: 'https://1rpc.io/eth', role: '隐私中继节点', fallbackMs: 220, isOfficial: true }
      ]
    },
    {
      key: 'polygon',
      name: 'Polygon PoS',
      badge: '跨链高频 · 137',
      chainId: 137,
      hexId: '0x89',
      symbol: 'POL',
      decimals: 18,
      explorer: 'https://polygonscan.com',
      note: 'Polygon 是跨往 Anubis 6714 的核心稳定币与资产中转链；注意 Polygon LGNS 与 Anubis LGNS 合约不同。',
      rpcs: [
        { url: 'https://polygon-rpc.com', role: '官方主 RPC', fallbackMs: 145, isOfficial: true },
        { url: 'https://polygon-bor-rpc.publicnode.com', role: '公共高可用节点', fallbackMs: 168, isOfficial: true },
        { url: 'https://1rpc.io/matic', role: '隐私中继节点', fallbackMs: 205, isOfficial: true }
      ]
    },
    {
      key: 'bsc',
      name: 'BNB Smart Chain',
      badge: 'USDT 高频 · 56',
      chainId: 56,
      hexId: '0x38',
      symbol: 'BNB',
      decimals: 18,
      explorer: 'https://bscscan.com',
      note: '中文用户 USDT 提币常用链，发起跨链前需预留少量 BNB 支付来源链 Gas。',
      rpcs: [
        { url: 'https://bsc-dataseed.binance.org', role: '官方主 RPC', fallbackMs: 132, isOfficial: true },
        { url: 'https://bsc-dataseed1.defibit.io', role: '官方备选 RPC', fallbackMs: 158, isOfficial: true },
        { url: 'https://bsc-rpc.publicnode.com', role: '公共高可用节点', fallbackMs: 185, isOfficial: true }
      ]
    },
    {
      key: 'arbitrum',
      name: 'Arbitrum One',
      badge: '头部 L2 · 42161',
      chainId: 42161,
      hexId: '0xa4b1',
      symbol: 'ETH',
      decimals: 18,
      explorer: 'https://arbiscan.io',
      note: '流动性最深的以太坊 Layer 2，适合意图桥与稳定币快速中转。',
      rpcs: [
        { url: 'https://arb1.arbitrum.io/rpc', role: '官方主 RPC', fallbackMs: 152, isOfficial: true },
        { url: 'https://arbitrum-one-rpc.publicnode.com', role: '公共高可用节点', fallbackMs: 174, isOfficial: true },
        { url: 'https://1rpc.io/arb', role: '隐私中继节点', fallbackMs: 210, isOfficial: true }
      ]
    },
    {
      key: 'base',
      name: 'Base',
      badge: '低费 L2 · 8453',
      chainId: 8453,
      hexId: '0x2105',
      symbol: 'ETH',
      decimals: 18,
      explorer: 'https://basescan.org',
      note: 'Coinbase 推出的 OP Stack L2，USDC 流动性强且单笔手续费极低。',
      rpcs: [
        { url: 'https://mainnet.base.org', role: '官方主 RPC', fallbackMs: 148, isOfficial: true },
        { url: 'https://base-rpc.publicnode.com', role: '公共高可用节点', fallbackMs: 176, isOfficial: true },
        { url: 'https://1rpc.io/base', role: '隐私中继节点', fallbackMs: 208, isOfficial: true }
      ]
    },
    {
      key: 'optimism',
      name: 'OP Mainnet',
      badge: 'OP 生态 · 10',
      chainId: 10,
      hexId: '0xa',
      symbol: 'ETH',
      decimals: 18,
      explorer: 'https://optimistic.etherscan.io',
      note: 'Superchain 核心主网，跨链意图桥与稳定币支持完善。',
      rpcs: [
        { url: 'https://mainnet.optimism.io', role: '官方主 RPC', fallbackMs: 154, isOfficial: true },
        { url: 'https://optimism-rpc.publicnode.com', role: '公共高可用节点', fallbackMs: 182, isOfficial: true },
        { url: 'https://1rpc.io/op', role: '隐私中继节点', fallbackMs: 215, isOfficial: true }
      ]
    }
  ];

  function $(id) { return document.getElementById(id); }

  function fmt(num, digits) {
    if (!isFinite(num)) return '—';
    var d = typeof digits === 'number' ? digits : 2;
    return Number(num).toLocaleString('zh-CN', { minimumFractionDigits: 0, maximumFractionDigits: d });
  }

  function fmtUsd(num, digits) {
    if (!isFinite(num)) return '—';
    var d = typeof digits === 'number' ? digits : 2;
    return '$' + Number(num).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function fmtCny(num, digits) {
    if (!isFinite(num)) return '—';
    var d = typeof digits === 'number' ? digits : 2;
    return '¥' + Number(num).toLocaleString('zh-CN', { minimumFractionDigits: d, maximumFractionDigits: d });
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function copyText(text) {
    if (!text) return Promise.resolve(false);
    if (navigator.clipboard && window.isSecureContext !== false && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () {
        return fallbackCopy(text);
      });
    }
    return fallbackCopy(text);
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

  function bindCopyButtons() {
    Array.prototype.slice.call(document.querySelectorAll('[data-copy]')).forEach(function (btn) {
      if (btn.dataset.boundCopy) return;
      btn.dataset.boundCopy = '1';
      btn.addEventListener('click', function () {
        var val = btn.getAttribute('data-copy') || '';
        var orig = btn.textContent;
        copyText(val).then(function (ok) {
          btn.textContent = ok ? '✓ 已复制' : '请手动复制';
          setTimeout(function () { btn.textContent = orig; }, 1600);
        });
      });
    });
  }

  function rpcCall(url, method, timeoutMs) {
    return new Promise(function (resolve) {
      var controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      var timer = controller ? setTimeout(function () { controller.abort(); }, timeoutMs || 4500) : null;
      var t0 = typeof performance !== 'undefined' ? performance.now() : Date.now();
      fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: method, params: [] }),
        signal: controller ? controller.signal : undefined
      }).then(function (res) {
        if (timer) clearTimeout(timer);
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      }).then(function (data) {
        var ms = Math.max(1, Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0));
        if (data && typeof data.result === 'string') {
          resolve({ ok: true, ms: ms, result: data.result });
        } else {
          resolve({ ok: false, ms: ms, error: (data && data.error && data.error.message) || '响应异常' });
        }
      }).catch(function (err) {
        if (timer) clearTimeout(timer);
        var ms = Math.max(1, Math.round((typeof performance !== 'undefined' ? performance.now() : Date.now()) - t0));
        resolve({ ok: false, ms: ms, error: err && err.name === 'AbortError' ? '请求超时' : '离线/跨域受限' });
      });
    });
  }

  function addNetworkToWallet(net, rpcUrl, statusEl) {
    if (!window.ethereum || typeof window.ethereum.request !== 'function') {
      if (statusEl) {
        statusEl.textContent = '未检测到浏览器钱包插件，请使用下方「复制完整 JSON / 参数」手动添加到钱包。';
        statusEl.className = 'msg err';
      }
      return;
    }
    if (statusEl) {
      statusEl.textContent = '正在唤起钱包添加 ' + net.name + ' (' + net.chainId + ')… 请在弹窗确认。';
      statusEl.className = 'msg info';
    }
    window.ethereum.request({
      method: 'wallet_addEthereumChain',
      params: [{
        chainId: net.hexId,
        chainName: net.name,
        nativeCurrency: { name: net.symbol, symbol: net.symbol, decimals: net.decimals },
        rpcUrls: [rpcUrl],
        blockExplorerUrls: [net.explorer]
      }]
    }).then(function () {
      if (statusEl) {
        statusEl.textContent = '✓ 已提交添加 ' + net.name + '（Chain ID ' + net.chainId + '），RPC：' + rpcUrl;
        statusEl.className = 'msg ok';
      }
    }).catch(function (err) {
      if (statusEl) {
        statusEl.textContent = '钱包未完成添加：' + (err && err.message ? err.message : '已取消') + '。可复制参数手动添加。';
        statusEl.className = 'msg err';
      }
    });
  }

  /* =========================================================================
     HUB: /products/index.html
     ========================================================================= */
  function initHub() {
    var chips = Array.prototype.slice.call(document.querySelectorAll('[data-filter]'));
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-cat]'));
    var search = $('hubSearch');
    var countEl = $('hubCount');
    var activeCat = 'all';

    function applyFilter() {
      var q = (search && search.value || '').trim().toLowerCase();
      var visible = 0;
      cards.forEach(function (card) {
        var cat = card.getAttribute('data-cat') || '';
        var text = (card.textContent || '').toLowerCase();
        var okCat = activeCat === 'all' || cat === activeCat;
        var okQ = !q || text.indexOf(q) >= 0;
        card.style.display = (okCat && okQ) ? '' : 'none';
        if (okCat && okQ) visible++;
      });
      if (countEl) countEl.textContent = '当前展示 ' + visible + ' / ' + cards.length + ' 款交互工具';
    }

    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        chips.forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        activeCat = chip.getAttribute('data-filter') || 'all';
        applyFilter();
      });
    });
    if (search) search.addEventListener('input', applyFilter);
    applyFilter();

    var liveBadge = $('hubAnubisStatus');
    if (liveBadge) {
      rpcCall(ANUBIS_RPCS[0].url, 'eth_blockNumber', 4000).then(function (r) {
        if (r.ok) {
          liveBadge.textContent = '● Anubis 6714 官方主节点在线 · ' + r.ms + 'ms · 区块 #' + parseInt(r.result, 16).toLocaleString('zh-CN');
          liveBadge.className = 'pill-tag green';
        } else {
          liveBadge.textContent = '● Anubis 6714 离线参考模式（官方 RPC 优先顺序已内置）';
          liveBadge.className = 'pill-tag gold';
        }
      });
    }
  }

  /* =========================================================================
     01. CHAINLIST-RPC: /products/chainlist-rpc/
     ========================================================================= */
  function initChainlistRpc() {
    var chainTabs = $('chainTabs');
    var rpcTableBody = $('rpcTableBody');
    var cfgBox = $('chainJsonOut');
    var statusMsg = $('chainStatusMsg');
    var summaryBox = $('rpcProbeSummary');
    var activeKey = 'anubis';
    var selectedRpc = ANUBIS_RPCS[0].url;
    var probeCache = {};

    function getNet() {
      for (var i = 0; i < EVM_NETWORKS.length; i++) {
        if (EVM_NETWORKS[i].key === activeKey) return EVM_NETWORKS[i];
      }
      return EVM_NETWORKS[0];
    }

    function renderTabs() {
      if (!chainTabs) return;
      chainTabs.innerHTML = EVM_NETWORKS.map(function (n) {
        var cls = n.key === activeKey ? 'chain-mini active' : 'chain-mini';
        return '<button type="button" class="' + cls + '" data-net="' + n.key + '">' +
          '<strong>' + escapeHtml(n.name) + '</strong>' +
          '<small>' + escapeHtml(n.badge) + ' · Gas: ' + escapeHtml(n.symbol) + '</small>' +
          '</button>';
      }).join('');
      Array.prototype.slice.call(chainTabs.querySelectorAll('[data-net]')).forEach(function (btn) {
        btn.addEventListener('click', function () {
          activeKey = btn.getAttribute('data-net');
          var net = getNet();
          selectedRpc = net.rpcs[0].url;
          renderTabs();
          renderDetails();
        });
      });
    }

    function renderDetails() {
      var net = getNet();
      if ($('netTitle')) $('netTitle').textContent = net.name + '（Chain ID ' + net.chainId + ' / ' + net.hexId + '）';
      if ($('netNote')) $('netNote').textContent = net.note;
      if ($('kChainId')) $('kChainId').textContent = net.chainId + ' / ' + net.hexId;
      if ($('kGasSym')) $('kGasSym').textContent = net.symbol;
      if ($('kPrimaryRpc')) $('kPrimaryRpc').textContent = selectedRpc;
      if ($('kExplorer')) $('kExplorer').textContent = net.explorer;

      if (cfgBox) {
        cfgBox.textContent = JSON.stringify({
          chainId: net.hexId,
          chainName: net.name,
          nativeCurrency: { name: net.symbol, symbol: net.symbol, decimals: net.decimals },
          rpcUrls: [selectedRpc],
          blockExplorerUrls: [net.explorer]
        }, null, 2);
      }

      if (rpcTableBody) {
        rpcTableBody.innerHTML = net.rpcs.map(function (r, idx) {
          var key = net.key + '|' + r.url;
          var res = probeCache[key];
          var statusHtml = '<span class="status-pill wait">参考基准 ~' + r.fallbackMs + 'ms</span>';
          var blockText = '待实时探测';
          if (res) {
            if (res.ok) {
              statusHtml = '<span class="status-pill ok">在线 · ' + res.ms + ' ms</span>';
              blockText = '#' + res.block.toLocaleString('zh-CN');
            } else {
              statusHtml = '<span class="status-pill bad">' + escapeHtml(res.error) + '（基准 ~' + r.fallbackMs + 'ms）</span>';
              blockText = '离线兜底参考';
            }
          }
          var pickLabel = r.url === selectedRpc ? '已选中 ✓' : '选用此节点';
          return '<tr>' +
            '<td><strong>#' + (idx + 1) + '</strong></td>' +
            '<td class="mono">' + escapeHtml(r.url) + '</td>' +
            '<td>' + escapeHtml(r.role) + '</td>' +
            '<td>' + statusHtml + '</td>' +
            '<td class="mono">' + escapeHtml(blockText) + '</td>' +
            '<td><button type="button" class="btn btn-sm ' + (r.url === selectedRpc ? 'btn-dark' : 'btn-outline') + '" data-pick-rpc="' + escapeHtml(r.url) + '">' + pickLabel + '</button></td>' +
            '</tr>';
        }).join('');

        Array.prototype.slice.call(rpcTableBody.querySelectorAll('[data-pick-rpc]')).forEach(function (btn) {
          btn.addEventListener('click', function () {
            selectedRpc = btn.getAttribute('data-pick-rpc');
            renderDetails();
            if (statusMsg) {
              statusMsg.textContent = '已切换当前生成配置使用的 RPC：' + selectedRpc;
              statusMsg.className = 'msg ok';
            }
          });
        });
      }
    }

    function runConcurrentProbe() {
      var net = getNet();
      var btn = $('probeAllBtn');
      if (btn) btn.disabled = true;
      if (summaryBox) {
        summaryBox.textContent = '正在浏览器端并发测速 ' + net.rpcs.length + ' 个节点（只读 eth_blockNumber）…';
        summaryBox.className = 'msg info';
      }
      Promise.all(net.rpcs.map(function (r) {
        return rpcCall(r.url, 'eth_blockNumber', 4500).then(function (res) {
          probeCache[net.key + '|' + r.url] = res.ok
            ? { ok: true, ms: res.ms, block: parseInt(res.result, 16) }
            : { ok: false, ms: res.ms, error: res.error };
          return { rpc: r, res: probeCache[net.key + '|' + r.url] };
        });
      })).then(function (all) {
        var okList = all.filter(function (x) { return x.res.ok; });
        var officialOk = okList.filter(function (x) { return x.rpc.isOfficial; });
        if (officialOk.length > 0) {
          officialOk.sort(function (a, b) { return a.res.ms - b.res.ms; });
          selectedRpc = officialOk[0].rpc.url;
          if (summaryBox) {
            summaryBox.textContent = '✓ 实测完成：' + okList.length + '/' + all.length + ' 在线。推荐最快官方节点：' + officialOk[0].rpc.url + '（' + officialOk[0].res.ms + 'ms，区块 #' + officialOk[0].res.block.toLocaleString('zh-CN') + '）。';
            summaryBox.className = 'msg ok';
          }
        } else if (okList.length > 0) {
          selectedRpc = okList[0].rpc.url;
          if (summaryBox) {
            summaryBox.textContent = '⚠ 官方节点当前不可达，已切换至可用兜底节点：' + okList[0].rpc.url + '（' + okList[0].res.ms + 'ms）。';
            summaryBox.className = 'msg info';
          }
        } else {
          if (summaryBox) {
            summaryBox.textContent = '当前浏览器网络或跨域策略限制了直连测速，已保留各节点官方顺位与离线参考延迟；可直接复制参数导入钱包。';
            summaryBox.className = 'msg info';
          }
        }
        renderDetails();
        if (btn) btn.disabled = false;
      });
    }

    if ($('probeAllBtn')) $('probeAllBtn').addEventListener('click', runConcurrentProbe);
    if ($('addWalletNetBtn')) {
      $('addWalletNetBtn').addEventListener('click', function () {
        addNetworkToWallet(getNet(), selectedRpc, statusMsg);
      });
    }
    if ($('copyNetJsonBtn')) {
      $('copyNetJsonBtn').addEventListener('click', function () {
        copyText(cfgBox ? cfgBox.textContent : '').then(function (ok) {
          if (statusMsg) {
            statusMsg.textContent = ok ? '✓ 已复制网络配置 JSON（含官方优先 RPC）。' : '复制失败，请手动选中复制。';
            statusMsg.className = ok ? 'msg ok' : 'msg err';
          }
        });
      });
    }
    if ($('copyNetTextBtn')) {
      $('copyNetTextBtn').addEventListener('click', function () {
        var net = getNet();
        var text = '网络名称：' + net.name + '\nChain ID：' + net.chainId + '\nHex ID：' + net.hexId +
          '\n货币符号：' + net.symbol + '\nRPC URL：' + selectedRpc + '\n区块浏览器：' + net.explorer;
        copyText(text).then(function (ok) {
          if (statusMsg) {
            statusMsg.textContent = ok ? '✓ 已复制纯文本参数，可直接粘贴至 MetaMask / Rabby / OKX / TP。' : '复制失败，请手动复制。';
            statusMsg.className = ok ? 'msg ok' : 'msg err';
          }
        });
      });
    }

    renderTabs();
    renderDetails();
  }

  /* =========================================================================
     02. JUMPER-BRIDGE: /products/jumper-bridge/
     ========================================================================= */
  function initJumperBridge() {
    var srcEl = $('jbSrc');
    var dstEl = $('jbDst');
    var tokEl = $('jbToken');
    var amtEl = $('jbAmount');
    var modeEl = $('jbMode');
    var outEl = $('jbRoutes');

    var srcGasUsd = { polygon: 0.03, bsc: 0.12, arbitrum: 0.18, base: 0.05, optimism: 0.10, ethereum: 4.80 };

    function render() {
      var src = srcEl ? srcEl.value : 'polygon';
      var dst = dstEl ? dstEl.value : 'anubis';
      var tok = tokEl ? tokEl.value : 'USDT';
      var amt = Math.max(10, parseFloat(amtEl && amtEl.value) || 1000);
      var mode = modeEl ? modeEl.value : 'best';
      var gas = srcGasUsd[src] || 0.15;

      var isAnubisDst = dst === 'anubis';
      var routes = [
        {
          name: 'AiLGNS 非托管跨链桥（Anubis 6714 专线）',
          tag: isAnubisDst ? '直达 6714 推荐' : '稳定币直连',
          tagCls: 'gold',
          feeRate: 0.0018,
          fixedFee: 0.80,
          slippageRate: amt > 25000 ? 0.0012 : 0.0003,
          etaSec: 120,
          etaLabel: '约 1–3 分钟',
          security: '非托管合约直连 · 9.4/10',
          gasNote: isAnubisDst ? '到账后可在 ailgns.dev/#/usdt 核对是否含 gasDAI 预留' : '到账即可链上使用',
          ctaUrl: 'https://ailgns.dev/?from=anubispass#/usdt',
          ctaLabel: '前往 ailgns.dev/#/usdt 执行 →'
        },
        {
          name: '意图秒到桥（Across / Intent 类）',
          tag: '最快秒到',
          tagCls: 'green',
          feeRate: 0.0009,
          fixedFee: 0.35 + (isAnubisDst ? 1.40 : 0),
          slippageRate: amt > 50000 ? 0.0015 : 0.0004,
          etaSec: isAnubisDst ? 240 : 22,
          etaLabel: isAnubisDst ? '需经 Polygon 中转 · 约 3–5 分钟' : '约 15–35 秒',
          security: '中继垫资 + 乐观结算 · 9.0/10',
          gasNote: isAnubisDst ? '需二段跨链到 6714，额外预留 Polygon POL Gas' : '单跳秒到，免等待主网最终性',
          ctaUrl: 'https://ailgns.dev/?from=anubispass#/gale',
          ctaLabel: '体验极速闪兑路径 →'
        },
        {
          name: '全链流动性池桥（Stargate / LayerZero 类）',
          tag: '大额稳定币池',
          tagCls: 'blue',
          feeRate: 0.0006,
          fixedFee: 1.95 + (isAnubisDst ? 1.10 : 0),
          slippageRate: amt > 30000 ? 0.0008 : 0.0002,
          etaSec: isAnubisDst ? 300 : 90,
          etaLabel: isAnubisDst ? '需中转 · 约 4–6 分钟' : '约 1–2 分钟',
          security: '统一流动性池 + 跨链消息验证 · 9.2/10',
          gasNote: '固定跨链消息费偏高，小额（<$300）费率偏贵，大额更具优势',
          ctaUrl: 'https://ailgns.dev/?from=anubispass#/usdt',
          ctaLabel: '对比 AiLGNS 稳定币跨链 →'
        },
        {
          name: '官方原生规范桥（Canonical Bridge）',
          tag: '最高原生安全',
          tagCls: '',
          feeRate: 0.0001,
          fixedFee: src === 'ethereum' ? 6.50 : 2.40,
          slippageRate: 0,
          etaSec: 900,
          etaLabel: '约 15 分钟（L2 提现至主网需 7 天）',
          security: '原生共识级校验 · 9.8/10',
          gasNote: '无协议滑点但耗时长，适合不急用资金的机构大额迁移',
          ctaUrl: 'https://ailgns.dev/?from=anubispass#/scan',
          ctaLabel: '完成后到账本查哈希 →'
        }
      ].map(function (r) {
        var protoFee = amt * r.feeRate + r.fixedFee;
        var slip = amt * r.slippageRate;
        var totalCost = protoFee + slip + gas;
        var net = Math.max(0, amt - totalCost);
        var pct = (totalCost / amt) * 100;
        var score = (100 - pct * 25) - (r.etaSec / 90) + (isAnubisDst && r.name.indexOf('AiLGNS') >= 0 ? 18 : 0);
        return Object.assign({}, r, { protoFee: protoFee, slip: slip, gas: gas, totalCost: totalCost, net: net, pct: pct, score: score });
      });

      if (mode === 'cheapest') {
        routes.sort(function (a, b) { return a.totalCost - b.totalCost; });
      } else if (mode === 'fastest') {
        routes.sort(function (a, b) { return a.etaSec - b.etaSec; });
      } else {
        routes.sort(function (a, b) { return b.score - a.score; });
      }

      var best = routes[0];
      var worst = routes.reduce(function (acc, cur) { return cur.totalCost > acc.totalCost ? cur : acc; }, routes[0]);
      if ($('jbKpiBest')) $('jbKpiBest').textContent = fmt(best.net, 2) + ' ' + tok;
      if ($('jbKpiCost')) $('jbKpiCost').textContent = fmtUsd(best.totalCost, 2) + '（' + fmt(best.pct, 2) + '%）';
      if ($('jbKpiEta')) $('jbKpiEta').textContent = best.etaLabel;
      if ($('jbKpiSave')) $('jbKpiSave').textContent = '最多省 ' + fmtUsd(Math.max(0, worst.totalCost - best.totalCost), 2);

      if (outEl) {
        outEl.innerHTML = routes.map(function (r, idx) {
          return '<div class="route-item ' + (idx === 0 ? 'best' : '') + '">' +
            '<div class="route-top">' +
              '<div class="route-title">' + (idx === 0 ? '🏆 ' : '#' + (idx + 1) + ' ') + escapeHtml(r.name) +
                ' <span class="pill-tag ' + r.tagCls + '">' + escapeHtml(r.tag) + '</span></div>' +
              '<strong style="font-size:18px;color:var(--green)">预计到账 ' + fmt(r.net, 2) + ' ' + escapeHtml(tok) + '</strong>' +
            '</div>' +
            '<div class="route-metrics">' +
              '<div><span>总综合费用</span><strong>' + fmtUsd(r.totalCost, 2) + ' (' + fmt(r.pct, 2) + '%)</strong></div>' +
              '<div><span>来源链 Gas</span><strong>' + fmtUsd(r.gas, 2) + '</strong></div>' +
              '<div><span>预计耗时</span><strong>' + escapeHtml(r.etaLabel) + '</strong></div>' +
              '<div><span>安全架构</span><strong>' + escapeHtml(r.security) + '</strong></div>' +
            '</div>' +
            '<p class="hint" style="margin:0">' + escapeHtml(r.gasNote) + ' · <a href="' + r.ctaUrl + '" rel="noopener">' + escapeHtml(r.ctaLabel) + '</a></p>' +
          '</div>';
        }).join('');
      }
    }

    [srcEl, dstEl, tokEl, amtEl, modeEl].forEach(function (el) {
      if (el) el.addEventListener('input', render);
      if (el) el.addEventListener('change', render);
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-jb-amt]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (amtEl) amtEl.value = btn.getAttribute('data-jb-amt');
        render();
      });
    });
    render();
  }

  /* =========================================================================
     03. STARGATE-STABLE: /products/stargate-stable/
     ========================================================================= */
  function initStargateStable() {
    var routeEl = $('sgRoute');
    var tokEl = $('sgToken');
    var amtEl = $('sgAmount');
    var utilEl = $('sgUtil');
    var utilValEl = $('sgUtilVal');
    var reserveEl = $('sgReserveGas');

    var routeConf = {
      'poly-anubis': { label: 'Polygon (137) → Anubis Chain (6714)', srcGas: 0.03, msgFee: 0.65, baseFee: 0.0008, needsGasDai: true, eta: '约 1–3 分钟' },
      'anubis-poly': { label: 'Anubis Chain (6714) → Polygon (137)', srcGas: 0.05, msgFee: 0.70, baseFee: 0.0008, needsGasDai: false, eta: '约 2–4 分钟' },
      'bsc-anubis': { label: 'BNB Chain (56) → Anubis Chain (6714)', srcGas: 0.12, msgFee: 0.75, baseFee: 0.0010, needsGasDai: true, eta: '约 1–3 分钟' },
      'arb-anubis': { label: 'Arbitrum (42161) → Anubis Chain (6714)', srcGas: 0.18, msgFee: 0.85, baseFee: 0.0009, needsGasDai: true, eta: '约 2–4 分钟' },
      'eth-anubis': { label: 'Ethereum (1) → Anubis Chain (6714)', srcGas: 4.90, msgFee: 1.40, baseFee: 0.0007, needsGasDai: true, eta: '约 3–8 分钟' }
    };

    function render() {
      var rKey = routeEl ? routeEl.value : 'poly-anubis';
      var cfg = routeConf[rKey] || routeConf['poly-anubis'];
      var tok = tokEl ? tokEl.value : 'USDT';
      var amt = Math.max(10, parseFloat(amtEl && amtEl.value) || 2000);
      var util = Math.min(98, Math.max(10, parseInt(utilEl && utilEl.value, 10) || 45));
      if (utilValEl) utilValEl.textContent = util + '%';
      var autoGasDai = !!(reserveEl && reserveEl.checked);

      // Equilibrium curve slippage model (Stargate Delta algorithm intuition)
      var extraSlip = util <= 60 ? 0.0002 : (util <= 80 ? 0.0008 + (util - 60) * 0.00008 : 0.0024 + (util - 80) * 0.00035);
      var sizeImpact = amt > 50000 ? 0.0009 : (amt > 10000 ? 0.0003 : 0);
      var totalSlipRate = extraSlip + sizeImpact;
      var slipUsd = amt * totalSlipRate;
      var poolFee = amt * cfg.baseFee;
      var totalFee = poolFee + slipUsd + cfg.srcGas + cfg.msgFee;
      var gasDaiBuf = (cfg.needsGasDai && autoGasDai) ? (amt >= 1000 ? 2.0 : 1.5) : 0;
      var netStable = Math.max(0, amt - totalFee - gasDaiBuf);

      if ($('sgNetOut')) $('sgNetOut').textContent = fmt(netStable, 2) + ' ' + tok;
      if ($('sgSlipOut')) $('sgSlipOut').textContent = fmt(totalSlipRate * 100, 3) + '%（' + fmtUsd(slipUsd, 2) + '）';
      if ($('sgFeeOut')) $('sgFeeOut').textContent = fmtUsd(totalFee, 2);
      if ($('sgGasOut')) $('sgGasOut').textContent = cfg.needsGasDai ? (gasDaiBuf > 0 ? fmt(gasDaiBuf, 1) + ' DAI（已预留 ✓）' : '⚠ 0 DAI（易卡手续费）') : '源链已含 gasDAI';

      var bar = $('sgHealthBar');
      if (bar) {
        var color = util <= 65 ? 'hot' : (util <= 82 ? 'warm' : 'warn');
        bar.innerHTML = '<div class="meter-seg ' + color + '" style="width:' + util + '%"></div>';
      }
      var verdict = $('sgVerdict');
      if (verdict) {
        var tip = util > 82
          ? '⚠ 当前模拟池子利用率偏高（' + util + '%），平衡滑点明显放大，建议拆笔或等待流动性回补后再大额跨链。'
          : '✓ 当前模拟池子深度健康（利用率 ' + util + '%），预计总磨损仅 ' + fmt((totalFee / amt) * 100, 2) + '%，预计耗时 ' + cfg.eta + '。';
        if (cfg.needsGasDai && !autoGasDai) {
          tip += ' 注意：跨入 Anubis 6714 后若钱包内无 DAI（gasDAI），任何后续转账或兑换都无法发出，强烈建议开启 1.5–2 DAI 预留！';
        }
        verdict.textContent = tip;
        verdict.className = 'verdict ' + (util > 82 || (cfg.needsGasDai && !autoGasDai) ? 'warn' : 'good');
      }
    }

    [routeEl, tokEl, amtEl, utilEl, reserveEl].forEach(function (el) {
      if (el) { el.addEventListener('input', render); el.addEventListener('change', render); }
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-sg-amt]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (amtEl) amtEl.value = btn.getAttribute('data-sg-amt');
        render();
      });
    });
    render();
  }

  /* =========================================================================
     04. ORBITER-L2: /products/orbiter-l2/
     ========================================================================= */
  function initOrbiterL2() {
    var amtEl = $('obAmount');
    var corrEl = $('obCorridor');
    var benchBody = $('obBenchBody');
    var rankWrap = $('obRankList');

    var corridors = {
      'arb-base': { label: 'Arbitrum → Base', flatMaker: 1.15, flatPct: 0.0002, intentPct: 0.0012, intentBase: 0.22, poolPct: 0.0006, poolBase: 1.85, galePct: 0.0010, galeBase: 0.45 },
      'poly-anubis': { label: 'Polygon → Anubis 6714', flatMaker: 1.35, flatPct: 0.0003, intentPct: 0.0015, intentBase: 0.35, poolPct: 0.0008, poolBase: 2.10, galePct: 0.0012, galeBase: 0.30 },
      'op-arb': { label: 'Optimism → Arbitrum', flatMaker: 1.10, flatPct: 0.0002, intentPct: 0.0011, intentBase: 0.20, poolPct: 0.0006, poolBase: 1.75, galePct: 0.0010, galeBase: 0.40 },
      'bsc-poly': { label: 'BNB Chain → Polygon', flatMaker: 1.40, flatPct: 0.0003, intentPct: 0.0014, intentBase: 0.30, poolPct: 0.0007, poolBase: 1.95, galePct: 0.0011, galeBase: 0.35 }
    };

    function calcModels(amt, c) {
      return [
        { name: '固定做市商桥（Orbiter 类）', fee: c.flatMaker + amt * c.flatPct, eta: '12–25 秒', type: '固定费为主', bestFor: '大额极速转账' },
        { name: '比例意图秒到桥（Intent 类）', fee: c.intentBase + amt * c.intentPct, eta: '15–40 秒', type: '低起步 + 比例费', bestFor: '$50–$900 小额' },
        { name: 'AiLGNS 极速闪兑/跨链通道', fee: c.galeBase + amt * c.galePct, eta: '30–90 秒', type: '低门槛直达 6714', bestFor: 'Anubis 6714 一站直达' },
        { name: '传统跨链池（Stargate 类）', fee: c.poolBase + amt * c.poolPct, eta: '1–3 分钟', type: '消息费 + 池费', bestFor: '$5,000+ 大额稳定币' }
      ];
    }

    function render() {
      var amt = Math.max(10, parseFloat(amtEl && amtEl.value) || 500);
      var c = corridors[corrEl ? corrEl.value : 'poly-anubis'] || corridors['poly-anubis'];
      var list = calcModels(amt, c).sort(function (a, b) { return a.fee - b.fee; });
      var winner = list[0];
      // Exact breakeven between fixed-fee maker and percentage intent bridge:
      // flatMaker + X*flatPct = intentBase + X*intentPct => X = (flatMaker - intentBase) / (intentPct - flatPct)
      var breakeven = (c.flatMaker - c.intentBase) / Math.max(0.0001, c.intentPct - c.flatPct);

      if ($('obWinner')) $('obWinner').textContent = winner.name;
      if ($('obWinnerFee')) $('obWinnerFee').textContent = fmtUsd(winner.fee, 2) + '（' + fmt((winner.fee / amt) * 100, 2) + '%）';
      if ($('obBreakeven')) $('obBreakeven').textContent = fmtUsd(breakeven, 0);
      if ($('obSpeed')) $('obSpeed').textContent = winner.eta;

      if (rankWrap) {
        rankWrap.innerHTML = list.map(function (m, i) {
          var rate = (m.fee / amt) * 100;
          return '<div class="route-item ' + (i === 0 ? 'best' : '') + '">' +
            '<div class="route-top"><div class="route-title">' + (i === 0 ? '🥇 ' : '#' + (i + 1) + ' ') + escapeHtml(m.name) +
            ' <span class="pill-tag ' + (i === 0 ? 'green' : '') + '">' + escapeHtml(m.type) + '</span></div>' +
            '<strong>' + fmtUsd(m.fee, 2) + ' <small>(' + fmt(rate, 2) + '%)</small></strong></div>' +
            '<p class="hint" style="margin:0">预计速度：' + escapeHtml(m.eta) + ' · 最适合场景：' + escapeHtml(m.bestFor) + ' · 净到账：' + fmtUsd(Math.max(0, amt - m.fee), 2) + '</p></div>';
        }).join('');
      }

      if (benchBody) {
        var tiers = [50, 500, 5000];
        benchBody.innerHTML = tiers.map(function (t) {
          var ms = calcModels(t, c);
          var bestM = ms.slice().sort(function (a, b) { return a.fee - b.fee; })[0];
          return '<tr>' +
            '<td><strong>$' + t.toLocaleString('en-US') + '</strong></td>' +
            '<td>' + fmtUsd(ms[0].fee, 2) + ' (' + fmt(ms[0].fee / t * 100, 2) + '%)</td>' +
            '<td>' + fmtUsd(ms[1].fee, 2) + ' (' + fmt(ms[1].fee / t * 100, 2) + '%)</td>' +
            '<td>' + fmtUsd(ms[2].fee, 2) + ' (' + fmt(ms[2].fee / t * 100, 2) + '%)</td>' +
            '<td><span class="pill-tag green">' + escapeHtml(bestM.name.split('（')[0]) + ' 最省</span></td>' +
            '</tr>';
        }).join('');
      }
    }

    [amtEl, corrEl].forEach(function (el) {
      if (el) { el.addEventListener('input', render); el.addEventListener('change', render); }
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-ob-amt]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (amtEl) amtEl.value = btn.getAttribute('data-ob-amt');
        render();
      });
    });
    render();
  }

  /* =========================================================================
     05. ACROSS-INTENT: /products/across-intent/
     ========================================================================= */
  function initAcrossIntent() {
    var stages = [
      {
        title: '1 · 用户签署跨链意图订单（Intent）',
        desc: '你在源链把资产锁定到托管合约（SpokePool），只声明「目标链我要收多少、最低可接受多少、多久过期」，全程无需把私钥交给任何人。'
      },
      {
        title: '2 · Relayer 中继商自有资金垫付秒到',
        desc: '链下竞争的中继商（Relayer）验证你源链交易后，直接用自己在目标链的流动资金 10–30 秒内先打款给你，替你承担源链 15 分钟最终性等待风险。'
      },
      {
        title: '3 · 乐观预言机（UMA）批量校验',
        desc: '数百笔垫付记录打包成一棵默克尔树，通过乐观预言机异步核验，把高昂的跨链证明成本均摊到极低水平，因此意图桥费率反而常比传统桥更便宜。'
      },
      {
        title: '4 · 资金池自动向中继商回补本金 + 垫资费',
        desc: '校验期无异议后，合约自动把你在源链锁定的资金与极小比例的垫资费释放给中继商。若中继商没履约，你的订单到期自动退款，零跑路风险。'
      }
    ];

    var flowBtns = Array.prototype.slice.call(document.querySelectorAll('[data-intent-stage]'));
    var stageBox = $('intentStageDesc');
    function setStage(idx) {
      flowBtns.forEach(function (b, i) { b.classList.toggle('active', i === idx); });
      if (stageBox && stages[idx]) {
        stageBox.innerHTML = '<strong>' + escapeHtml(stages[idx].title) + '</strong><p style="margin:6px 0 0">' + escapeHtml(stages[idx].desc) + '</p>';
      }
    }
    flowBtns.forEach(function (b, i) {
      b.addEventListener('click', function () { setStage(i); });
    });
    setStage(0);

    var amtEl = $('acAmount');
    var volEl = $('acVol');
    var srcEl = $('acSrc');

    function renderCalc() {
      var amt = Math.max(50, parseFloat(amtEl && amtEl.value) || 2500);
      var vol = volEl ? volEl.value : 'normal';
      var src = srcEl ? srcEl.value : 'arbitrum';

      var relayerBps = vol === 'calm' ? 3 : (vol === 'normal' ? 6 : 12); // basis points
      var lpBps = 2;
      var dstGas = src === 'ethereum' ? 1.40 : 0.25;
      var intentRelayerFee = amt * (relayerBps / 10000);
      var intentLpFee = amt * (lpBps / 10000);
      var intentTotal = intentRelayerFee + intentLpFee + dstGas;

      var tradFee = amt * 0.0006 + (src === 'ethereum' ? 5.20 : 2.20);
      // Opportunity / volatility exposure over 15 minutes
      var volRiskPct = vol === 'calm' ? 0.0008 : (vol === 'normal' ? 0.0022 : 0.0065);
      var tradDelayRisk = amt * volRiskPct;

      if ($('acRelayerFee')) $('acRelayerFee').textContent = fmtUsd(intentRelayerFee, 2) + '（' + relayerBps + ' bps）';
      if ($('acIntentTotal')) $('acIntentTotal').textContent = fmtUsd(intentTotal, 2) + '（' + fmt(intentTotal / amt * 100, 3) + '%）';
      if ($('acTradTotal')) $('acTradTotal').textContent = fmtUsd(tradFee, 2) + ' + ~15分钟波动敞口 ' + fmtUsd(tradDelayRisk, 2);
      if ($('acTimeSaved')) $('acTimeSaved').textContent = '节省约 14.5 分钟';

      var verd = $('acVerdict');
      if (verd) {
        verd.textContent = '按 ' + fmtUsd(amt, 0) + ' 跨链测算：意图桥显性总成本约 ' + fmtUsd(intentTotal, 2) +
          '（中继垫资费 ' + fmtUsd(intentRelayerFee, 2) + ' + LP 费 ' + fmtUsd(intentLpFee, 2) + ' + 目标链 Gas ' + fmtUsd(dstGas, 2) +
          '），约 15–30 秒到账；相比传统 15 分钟桥少承担约 ' + fmtUsd(tradDelayRisk, 2) + ' 的在途价格波动风险。';
        verd.className = 'verdict good';
      }
    }

    [amtEl, volEl, srcEl].forEach(function (el) {
      if (el) { el.addEventListener('input', renderCalc); el.addEventListener('change', renderCalc); }
    });
    renderCalc();
  }

  /* =========================================================================
     06. METAMASK-SETUP: /products/metamask-setup/
     ========================================================================= */
  function initMetamaskSetup() {
    var guides = {
      okx: {
        name: 'OKX Wallet（欧易 Web3 钱包）',
        tag: '中文用户最顺手 · 手机/插件双端',
        pitfall: '避坑提醒：OKX 钱包内切换网络后，务必确认顶部网络名显示「Anubis Chain」且原生币显示「DAI」；切勿在交易所充提页直接选错链。',
        desktop: [
          ['步骤 1 · 打开网络管理', '点击右上角 OKX 浏览器扩展图标 → 点击左上角当前网络下拉栏 → 底部点击「管理网络」→「添加自定义网络」。'],
          ['步骤 2 · 逐项粘贴 6714 参数', '网络名称填 Anubis Chain；RPC 填 https://rpc.anubispace.org；链 ID 填 6714；货币符号填 DAI；区块浏览器填 https://ailgns.dev/?from=anubispass#/scan。'],
          ['步骤 3 · 保存并切换网络', '点击「保存」后立即切到 Anubis Chain，首页资产栏应出现原生 DAI（gasDAI）图标。'],
          ['步骤 4 · 添加代币并小额试发', '点击「管理币种」→「自定义币种」，粘贴 AiLGNS / LGNS / gLGNS 合约地址，核对小数位无误后再小额测试。']
        ],
        mobile: [
          ['步骤 1 · 切到 Web3 钱包页', '打开 OKX App 顶部切换至「Web3 钱包」（不是交易所账户）→ 点击右上角网络图标 → 滑动到底部点「管理网络」→「自定义网络」。'],
          ['步骤 2 · 填写官方优先参数', '按下方参数复制填入：网络名称 Anubis Chain、RPC https://rpc.anubispace.org、Chain ID 6714、符号 DAI。'],
          ['步骤 3 · 用内置浏览器访问主站', '点击底部「发现」在地址栏输入 https://ailgns.dev/?from=anubispass，连接钱包并核对右上角网络为 6714。'],
          ['步骤 4 · 核对四币小数位', 'AiLGNS 18 位、Anubis LGNS 9 位、gLGNS 18 位、DAI 18 位；不认识的空投币不要点授权。']
        ]
      },
      tp: {
        name: 'TokenPocket（TP 钱包）',
        tag: '安卓/iOS 老牌移动端钱包',
        pitfall: '安卓 TP 避坑提醒：在 TP 内置浏览器里如遇到 RPC 加载慢，按官方顺位依次换 rpc4 / rpc2 / rpc3；如需上传凭证遇到钱包拦截，可直接复制链接用系统浏览器打开。',
        desktop: [
          ['步骤 1 · 打开 TP 插件网络设置', '打开 TokenPocket 浏览器插件 → 点击左上角网络切换栏 → 点底部「添加自定义网络」。'],
          ['步骤 2 · 填入 6714 与 DAI', '填写名称 Anubis Chain、RPC https://rpc.anubispace.org、Chain ID 6714、默认代币符号 DAI、浏览器 https://ailgns.dev/?from=anubispass#/scan。'],
          ['步骤 3 · 切换并检查区块高度', '保存后切换到 Anubis Chain，确认节点状态绿灯（延迟正常）后再发起交互。'],
          ['步骤 4 · 导入四币合约', '在资产页点击「+」→「自定义代币」，逐一核对 Anubis 6714 合约地址后再转入资产。']
        ],
        mobile: [
          ['步骤 1 · 添加自定义 EVM 链', '打开 TP App → 点击左上角「钱包列表」图标 → 点右上角「+」→ 选择底部「自定义网络」→「添加自定义网络」。'],
          ['步骤 2 · 选择便捷入口或手动填写', '网络名称 Anubis Chain，节点链接填 https://rpc.anubispace.org（切勿把兜底节点放第一），Chain ID 6714，符号 DAI。'],
          ['步骤 3 · 创建或同步现有 EVM 地址', '点击刚添加的 Anubis Chain → 选择「同步钱包」（同一套 EVM 0x 地址无需新备份助记词，严禁把助记词发给任何人）。'],
          ['步骤 4 · 发现页直达主站', '在「发现」搜索栏输入 https://ailgns.dev/?from=anubispass，先查清 gasDAI 余额再执行交易。']
        ]
      },
      metamask: {
        name: 'MetaMask（小狐狸钱包）',
        tag: '全球最通用 EVM 钱包',
        pitfall: 'MetaMask 常见报错：「该链 ID 已存在」说明以前添加过旧节点，请先在设置 → 网络中删除旧 6714，再用官方优先 RPC 重新保存。',
        desktop: [
          ['步骤 1 · 进入手动添加网络', '点击 MetaMask 左上角网络下拉菜单 → 点击底部「添加网络」→ 在新页面点「手动添加网络」。'],
          ['步骤 2 · 填写 5 项标准字段', '网络名称 Anubis Chain；新的 RPC URL 填 https://rpc.anubispace.org；链 ID 填 6714；货币符号 DAI；区块链浏览器填 https://ailgns.dev/?from=anubispass#/scan。'],
          ['步骤 3 · 忽略符号提示直接保存', '若 MetaMask 提示「DAI 符号与已知列表不同」属正常现象（Anubis 原生 Gas 即 DAI），核对 Chain ID 为 6714 后放心点保存。'],
          ['步骤 4 · 一键切换并验证', '点击「切换至 Anubis Chain」，打开区块账本核验地址余额与交易哈希。']
        ],
        mobile: [
          ['步骤 1 · 手机 App 打开网络菜单', '打开 MetaMask App → 点击顶部网络名称 → 点「添加网络」→ 切换到「自定义网络」标签页。'],
          ['步骤 2 · 逐项粘贴参数', '复制下方网络名称、RPC、Chain ID 6714、符号 DAI 与浏览器地址并保存（注意末尾不要多空格）。'],
          ['步骤 3 · 检查自带浏览器地址栏', '点底部指南针打开 MetaMask 内置浏览器，输入 https://ailgns.dev/?from=anubispass 并收藏书签防钓鱼。'],
          ['步骤 4 · 备好少量 gasDAI', '发送任何交易前确认钱包内已有 ≥1.5 DAI 支付手续费，首次转账只发小额测试单。']
        ]
      },
      rabby: {
        name: 'Rabby Wallet（防误签多链钱包）',
        tag: '交易前自动模拟余额变化',
        pitfall: 'Rabby 优势提示：每次签名都会先模拟显示「你将失去什么、得到什么」；添加 6714 自定义网络后建议开启「只读安全提醒」与合约风险拦截。',
        desktop: [
          ['步骤 1 · 打开 Add Custom Network', '打开 Rabby 插件 → 点击底部「More（更多）」→ 选择「Add Custom Network（添加自定义网络）」。'],
          ['步骤 2 · 输入 Chain ID 与 RPC', 'Chain ID 填 6714，RPC URL 填 https://rpc.anubispace.org，Network Name 填 Anubis Chain，Symbol 填 DAI，Explorer 填 https://ailgns.dev/?from=anubispass#/scan。'],
          ['步骤 3 · 自动校验 RPC 连通', 'Rabby 会即时校验该 RPC 返回的链 ID 是否为 0x1a3a（6714），绿勾通过后点击「Confirm」。'],
          ['步骤 4 · 开启交易预演防钓鱼', '在 ailgns.dev 连接 Rabby 时，每次签名请看清预演卡片中的代币合约与授权额度，杜绝盲签。']
        ],
        mobile: [
          ['步骤 1 · 打开 Rabby Mobile 设置', '打开 Rabby 手机版 → 进入「Settings」→「Custom Network」→ 点击右上角「+ Add」。'],
          ['步骤 2 · 粘贴官方主 RPC', '填入 Anubis Chain / 6714 / DAI / https://rpc.anubispace.org，备用节点按 rpc4 → rpc2 → rpc3 顺位保存。'],
          ['步骤 3 · 启用白名单与只读观察', '大额冷钱包建议仅以「Watch-only（观察钱包）」导入手机，热钱包仅留小额日常资金。'],
          ['步骤 4 · 连接 DApp 前核对域名', '确认浏览器域名严格为 ailgns.dev，再签名确认交易。']
        ]
      }
    };

    var curWallet = 'okx';
    var curDevice = 'mobile';

    function render() {
      var g = guides[curWallet] || guides.okx;
      var steps = curDevice === 'desktop' ? g.desktop : g.mobile;
      if ($('mmWalletTitle')) $('mmWalletTitle').textContent = g.name + '（' + (curDevice === 'desktop' ? '电脑浏览器插件版' : '手机 App 版') + '）';
      if ($('mmWalletTag')) $('mmWalletTag').textContent = g.tag;
      if ($('mmPitfall')) $('mmPitfall').textContent = g.pitfall;
      if ($('mmStepsOut')) {
        $('mmStepsOut').innerHTML = steps.map(function (s) {
          return '<li><strong>' + escapeHtml(s[0]) + '</strong><p>' + escapeHtml(s[1]) + '</p></li>';
        }).join('');
      }
      Array.prototype.slice.call(document.querySelectorAll('[data-mm-wallet]')).forEach(function (b) {
        var active = b.getAttribute('data-mm-wallet') === curWallet;
        b.classList.toggle('active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      Array.prototype.slice.call(document.querySelectorAll('[data-mm-dev]')).forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-mm-dev') === curDevice);
      });
    }

    Array.prototype.slice.call(document.querySelectorAll('[data-mm-wallet]')).forEach(function (b) {
      b.addEventListener('click', function () { curWallet = b.getAttribute('data-mm-wallet'); render(); });
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-mm-dev]')).forEach(function (b) {
      b.addEventListener('click', function () { curDevice = b.getAttribute('data-mm-dev'); render(); });
    });

    var addBtn = $('mmAddOneClick');
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        addNetworkToWallet(EVM_NETWORKS[0], ANUBIS_RPCS[0].url, $('mmActionMsg'));
      });
    }
    var copyAll = $('mmCopyAll');
    if (copyAll) {
      copyAll.addEventListener('click', function () {
        var txt = 'Anubis Chain 6714 官方优先网络配置（AnubisPass）\n网络名称：Anubis Chain\nChain ID：6714\nHex ID：0x1a3a\n货币符号：DAI\n首选 RPC：https://rpc.anubispace.org\n备选 RPC：https://rpc4.anubispace.org / rpc2 / rpc3（兜底：https://rpc.ailgns.dev）\n区块浏览器：https://ailgns.dev/?from=anubispass#/scan';
        copyText(txt).then(function (ok) {
          var m = $('mmActionMsg');
          if (m) { m.textContent = ok ? '✓ 已复制 6714 完整网络配置参数！' : '请手动复制上方字段。'; m.className = ok ? 'msg ok' : 'msg err'; }
        });
      });
    }
    render();
  }

  /* =========================================================================
     07. RABBY-SECURITY: /products/rabby-security/
     ========================================================================= */
  function initRabbySecurity() {
    var tierEl = $('rbTier');
    var freqEl = $('rbFreq');
    var hwEl = $('rbHw');
    var checks = Array.prototype.slice.call(document.querySelectorAll('[data-sec-check]'));
    var lastPlan = '';

    var tierUsd = { small: 1500, mid: 12000, large: 60000, whale: 250000 };

    function render() {
      var tier = tierEl ? tierEl.value : 'mid';
      var freq = freqEl ? freqEl.value : 'defi';
      var hw = hwEl ? hwEl.value : 'single';
      var total = tierUsd[tier] || 12000;

      // Segregation percentages (Cold / Warm / Hot)
      var coldPct = tier === 'small' ? 50 : (tier === 'mid' ? 70 : (tier === 'large' ? 80 : 85));
      var hotPct = freq === 'hold' ? 5 : (freq === 'defi' ? 10 : 15);
      if (tier === 'whale') hotPct = Math.min(hotPct, 5);
      var warmPct = Math.max(0, 100 - coldPct - hotPct);

      var coldUsd = total * coldPct / 100;
      var warmUsd = total * warmPct / 100;
      var hotUsd = total * hotPct / 100;
      var dailyLimit = Math.min(hotUsd, Math.max(150, total * 0.04));

      var checkedCount = 0;
      checks.forEach(function (cb) {
        if (cb.checked) checkedCount++;
        var row = cb.closest('.check-item');
        if (row) row.classList.toggle('checked', cb.checked);
      });
      var hwBonus = hw === 'multisig' ? 20 : (hw === 'single' ? 12 : 0);
      var score = Math.min(100, Math.round((checkedCount / Math.max(1, checks.length)) * 80 + hwBonus));
      var grade = score >= 85 ? 'A+ 安全通关 ✓' : (score >= 60 ? 'B 建议加固' : 'C 高危预警');

      if ($('rbColdOut')) $('rbColdOut').textContent = coldPct + '%（约 ' + fmtUsd(coldUsd, 0) + '）';
      if ($('rbWarmOut')) $('rbWarmOut').textContent = warmPct + '%（约 ' + fmtUsd(warmUsd, 0) + '）';
      if ($('rbHotOut')) $('rbHotOut').textContent = hotPct + '%（约 ' + fmtUsd(hotUsd, 0) + '）';
      if ($('rbDailyOut')) $('rbDailyOut').textContent = '≤ ' + fmtUsd(dailyLimit, 0) + ' / 日';
      if ($('rbScoreOut')) $('rbScoreOut').textContent = score + ' / 100';
      if ($('rbGradeStamp')) {
        $('rbGradeStamp').textContent = grade;
        $('rbGradeStamp').className = 'stamp-mini ' + (score >= 85 ? 'pass' : (score < 60 ? 'fail' : ''));
      }
      if ($('rbBar')) {
        $('rbBar').innerHTML =
          '<div class="meter-seg cold" style="width:' + coldPct + '%" title="冷金库"></div>' +
          '<div class="meter-seg warm" style="width:' + warmPct + '%" title="温交互"></div>' +
          '<div class="meter-seg hot" style="width:' + hotPct + '%" title="热钱包"></div>';
      }
      if ($('rbVerdict')) {
        var advice = [];
        if (hw === 'none' && total >= 10000) advice.push('资产规模 ≥$10,000 强烈建议配置硬件钱包（如 Ledger / OneKey / Keystone）存放冷仓');
        if (checkedCount < checks.length) advice.push('仍有 ' + (checks.length - checkedCount) + ' 项防钓鱼习惯未勾选，请逐项落实');
        advice.push('每次链上大额交互后，定期前往 ailgns.dev/#/revoke 撤销不再使用的 ERC-20 无限授权');
        $('rbVerdict').textContent = '体检评级【' + grade + '】：' + advice.join('；') + '。';
        $('rbVerdict').className = 'verdict ' + (score >= 85 ? 'good' : 'warn');
      }

      lastPlan = [
        'AnubisPass 钱包安全与冷热隔离方案（2027-01-02）',
        '评估安全分：' + score + '/100（' + grade + '）',
        '冷钱包金库（永不连接陌生 DApp）：' + coldPct + '%（≈' + fmtUsd(coldUsd, 0) + '）',
        '温钱包（仅交互白名单协议）：' + warmPct + '%（≈' + fmtUsd(warmUsd, 0) + '）',
        '热钱包（日常打新/跨链/小额）：' + hotPct + '%（≈' + fmtUsd(hotUsd, 0) + '）',
        '建议单日热钱包风险上限：' + fmtUsd(dailyLimit, 0),
        '授权清理入口：https://ailgns.dev/?from=anubispass#/revoke'
      ].join('\n');
    }

    [tierEl, freqEl, hwEl].concat(checks).forEach(function (el) {
      if (el) el.addEventListener('change', render);
    });
    if ($('rbCopyPlan')) {
      $('rbCopyPlan').addEventListener('click', function () {
        var btn = $('rbCopyPlan');
        copyText(lastPlan).then(function (ok) {
          btn.textContent = ok ? '✓ 已复制安全规划卡' : '请手动复制';
          setTimeout(function () { btn.textContent = '📋 复制个人安全规划卡'; }, 1600);
        });
      });
    }
    render();
  }

  /* =========================================================================
     08. OWLRACLE-GAS: /products/owlracle-gas/
     ========================================================================= */
  function initOwlracleGas() {
    var gasLimitEl = $('owLimit');
    var gweiEl = $('owGwei');
    var priceEl = $('owPrice');
    var fxEl = $('owFx');
    var countEl = $('owCount');
    var liveNote = $('owLiveNote');

    var chainPresets = {
      anubis: { name: 'Anubis Chain 6714', sym: 'DAI', gwei: 5.0, price: 1.00 },
      ethereum: { name: 'Ethereum Mainnet', sym: 'ETH', gwei: 14.0, price: 3400 },
      polygon: { name: 'Polygon PoS', sym: 'POL', gwei: 38.0, price: 0.55 },
      bsc: { name: 'BNB Smart Chain', sym: 'BNB', gwei: 1.2, price: 640 },
      arbitrum: { name: 'Arbitrum One', sym: 'ETH', gwei: 0.08, price: 3400 },
      base: { name: 'Base', sym: 'ETH', gwei: 0.04, price: 3400 }
    };
    var activeChain = 'anubis';

    function render() {
      var c = chainPresets[activeChain] || chainPresets.anubis;
      var limit = Math.max(21000, parseFloat(gasLimitEl && gasLimitEl.value) || 21000);
      var gwei = Math.max(0.001, parseFloat(gweiEl && gweiEl.value) || c.gwei);
      var price = Math.max(0.0001, parseFloat(priceEl && priceEl.value) || c.price);
      var fx = Math.max(1, parseFloat(fxEl && fxEl.value) || 7.25);
      var cnt = Math.max(1, Math.min(200, parseInt(countEl && countEl.value, 10) || 1));

      var nativePerTx = (limit * gwei) / 1e9;
      var usdPerTx = nativePerTx * price;
      var cnyPerTx = usdPerTx * fx;
      var batchUsd = usdPerTx * cnt;
      var batchCny = cnyPerTx * cnt;

      if ($('owNativeOut')) $('owNativeOut').textContent = fmt(nativePerTx, 6) + ' ' + c.sym;
      if ($('owUsdOut')) $('owUsdOut').textContent = fmtUsd(usdPerTx, 4);
      if ($('owCnyOut')) $('owCnyOut').textContent = fmtCny(cnyPerTx, 4);
      if ($('owBatchOut')) $('owBatchOut').textContent = fmtCny(batchCny, 2) + '（' + fmtUsd(batchUsd, 2) + '）';

      if ($('owVerdict')) {
        var extra = activeChain === 'anubis'
          ? 'Anubis 6714 原生 Gas 为 DAI（1 DAI ≈ $1），按护照保守安全冗余建议至少保留 ' + fmt(Math.max(1.5, cnt * 0.5), 1) + ' DAI 防止高频交互时 Gas 不足。'
          : c.name + ' 当前按 ' + fmt(gwei, 2) + ' Gwei、' + c.sym + ' 单价 $' + fmt(price, 2) + ' 估算，单笔约 ' + fmtCny(cnyPerTx, 3) + '。';
        $('owVerdict').textContent = extra;
        $('owVerdict').className = 'verdict good';
      }
    }

    function selectChain(key) {
      activeChain = key;
      var c = chainPresets[key] || chainPresets.anubis;
      if (gweiEl) gweiEl.value = c.gwei;
      if (priceEl) priceEl.value = c.price;
      Array.prototype.slice.call(document.querySelectorAll('[data-ow-chain]')).forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-ow-chain') === key);
      });
      render();
    }

    function probeAnubisGas() {
      if (liveNote) {
        liveNote.textContent = '正在按官方 RPC 顺位探测 Anubis 6714 实时 eth_gasPrice…';
        liveNote.className = 'msg info';
      }
      var idx = 0;
      function tryNext() {
        if (idx >= ANUBIS_RPCS.length) {
          if (liveNote) {
            liveNote.textContent = '当前浏览器网络无法直连节点，已自动启用离线参考 Gas（5.00 Gwei · DAI）；参数仍可自由编辑换算。';
            liveNote.className = 'msg info';
          }
          return;
        }
        var item = ANUBIS_RPCS[idx++];
        rpcCall(item.url, 'eth_gasPrice', 3800).then(function (r) {
          if (r.ok) {
            var wei = parseInt(r.result, 16);
            var gwei = Math.max(0.01, wei / 1e9);
            chainPresets.anubis.gwei = Number(gwei.toFixed(3));
            if ($('owAnubisLiveVal')) $('owAnubisLiveVal').textContent = fmt(gwei, 2) + ' Gwei（实测 · ' + r.ms + 'ms）';
            if (activeChain === 'anubis' && gweiEl) gweiEl.value = chainPresets.anubis.gwei;
            if (liveNote) {
              liveNote.textContent = '✓ 已从第 ' + idx + ' 顺位节点 ' + item.url + ' 实测 Anubis 6714 实时 Gas：' + fmt(gwei, 3) + ' Gwei（' + r.ms + 'ms）。';
              liveNote.className = 'msg ok';
            }
            render();
          } else {
            tryNext();
          }
        });
      }
      tryNext();
    }

    Array.prototype.slice.call(document.querySelectorAll('[data-ow-chain]')).forEach(function (b) {
      b.addEventListener('click', function () { selectChain(b.getAttribute('data-ow-chain')); });
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-ow-limit]')).forEach(function (b) {
      b.addEventListener('click', function () {
        if (gasLimitEl) gasLimitEl.value = b.getAttribute('data-ow-limit');
        render();
      });
    });
    [gasLimitEl, gweiEl, priceEl, fxEl, countEl].forEach(function (el) {
      if (el) el.addEventListener('input', render);
    });
    if ($('owRefreshBtn')) $('owRefreshBtn').addEventListener('click', probeAnubisGas);

    selectChain('anubis');
    probeAnubisGas();
  }

  /* =========================================================================
     09. MOONPAY-OFFRAMP: /products/moonpay-offramp/
     ========================================================================= */
  function initMoonpayOfframp() {
    var cnyEl = $('mpCny');
    var dirEl = $('mpDir');
    var kycEl = $('mpKyc');
    var rowsEl = $('mpCompareRows');

    function render() {
      var cny = Math.max(500, parseFloat(cnyEl && cnyEl.value) || 10000);
      var dir = dirEl ? dirEl.value : 'offramp';
      var kyc = kycEl ? kycEl.value : 'ready';
      var meetsCnh = cny >= 1500 && kyc === 'ready';

      var channels = [
        {
          name: '合规持牌结汇通道（AiLGNS CNH · 维护升级中）',
          tag: meetsCnh ? '条件达标 · 维护期关注公告' : '需 ≥¥1,500 + .ailgns 实名',
          tagCls: 'gold',
          feeRate: dir === 'offramp' ? 0.012 : 0.015,
          fixed: 0,
          kycReq: '本人自注册 .ailgns 域名 + 1:1 实名绑定（单笔 ≥¥1,500）',
          risk: '低（持牌结汇直达个人银联借记卡）',
          riskCls: 'green',
          note: '当前 ailgns.dev/#/cnh 处于全自动打款优化维护期，建议先完成域名与实名筹备，恢复开放以主站公告为准。'
        },
        {
          name: '海外合规刷卡/银行通道（MoonPay / Transak 类）',
          tag: '海外卡合规',
          tagCls: 'blue',
          feeRate: dir === 'offramp' ? 0.028 : 0.039,
          fixed: 28,
          kycReq: '护照/国际 ID 实名 + 海外银行账户或支持加密的 Visa/Mastercard',
          risk: '低（海外持牌通道，但国内卡多不支持直接收付款）',
          riskCls: 'blue',
          note: '显性费率 + 汇损偏高（约 2.8%–4.5%），适合已持有海外合规银行卡的用户。'
        },
        {
          name: '传统 C2C / P2P 散户点对点盘',
          tag: '高冻卡风险预警',
          tagCls: 'red',
          feeRate: dir === 'offramp' ? 0.008 : 0.009,
          fixed: 0,
          kycReq: '交易所基础 KYC + 陌生对手方银行卡/支付宝/微信转账',
          risk: '极高（资金来源不可追溯，易涉灰产司法止付/冻卡）',
          riskCls: 'red',
          note: '表面点差看似仅 0.8%，但一旦收到涉案资金导致银行卡冻结，隐性时间与资金成本远超合规通道费率。'
        }
      ];

      var cnhLoss = cny * channels[0].feeRate;
      var cardLoss = cny * channels[1].feeRate + channels[1].fixed;
      if ($('mpKpiCnh')) $('mpKpiCnh').textContent = fmtCny(cny - cnhLoss, 0);
      if ($('mpKpiCard')) $('mpKpiCard').textContent = fmtCny(cny - cardLoss, 0);
      if ($('mpKpiElig')) $('mpKpiElig').textContent = meetsCnh ? '符合 CNH 门槛 ✓' : (cny < 1500 ? '不足 ¥1,500' : '待补域名实名');
      if ($('mpKpiRisk')) $('mpKpiRisk').textContent = 'P2P 严禁混用日常工资卡';

      if (rowsEl) {
        rowsEl.innerHTML = channels.map(function (ch, idx) {
          var loss = cny * ch.feeRate + ch.fixed;
          var net = Math.max(0, cny - loss);
          var effPct = (loss / cny) * 100;
          return '<div class="route-item ' + (idx === 0 ? 'best' : '') + '">' +
            '<div class="route-top"><div class="route-title">' + escapeHtml(ch.name) +
            ' <span class="pill-tag ' + ch.tagCls + '">' + escapeHtml(ch.tag) + '</span></div>' +
            '<strong>参考净值 ' + fmtCny(net, 0) + '</strong></div>' +
            '<div class="route-metrics">' +
              '<div><span>参考综合折损</span><strong>' + fmtCny(loss, 1) + ' (' + fmt(effPct, 2) + '%)</strong></div>' +
              '<div><span>KYC 与门槛</span><strong>' + escapeHtml(ch.kycReq) + '</strong></div>' +
              '<div><span>冻卡风控等级</span><strong><span class="pill-tag ' + ch.riskCls + '">' + escapeHtml(ch.risk) + '</span></strong></div>' +
              '<div><span>业务方向</span><strong>' + (dir === 'offramp' ? '加密资产 → 法币' : '法币 → 加密资产') + '</strong></div>' +
            '</div>' +
            '<p class="hint" style="margin:0">' + escapeHtml(ch.note) + '</p>' +
          '</div>';
        }).join('');
      }
    }

    [cnyEl, dirEl, kycEl].forEach(function (el) {
      if (el) { el.addEventListener('input', render); el.addEventListener('change', render); }
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-mp-cny]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (cnyEl) cnyEl.value = btn.getAttribute('data-mp-cny');
        render();
      });
    });
    render();
  }

  /* =========================================================================
     10. SAFE-MULTISIG: /products/safe-multisig/
     ========================================================================= */
  function initSafeMultisig() {
    var mEl = $('sfTotal');
    var nEl = $('sfThresh');
    var mVal = $('sfTotalVal');
    var nVal = $('sfThreshVal');
    var slotsEl = $('sfSlots');
    var auditChecks = Array.prototype.slice.call(document.querySelectorAll('[data-sf-audit]'));

    function render() {
      var m = Math.min(15, Math.max(2, parseInt(mEl && mEl.value, 10) || 5));
      if (nEl) nEl.max = String(m);
      var n = Math.min(m, Math.max(1, parseInt(nEl && nEl.value, 10) || 3));
      if (nEl) nEl.value = String(n);
      if (mVal) mVal.textContent = m + ' 人';
      if (nVal) nVal.textContent = n + ' 签';

      var lossTol = m - n;
      var ratio = n / m;
      var grade = '黄金平衡 ✓';
      var gradeCls = 'pass';
      var detail = '';

      if (n === 1) {
        grade = '高危 · 单点盗转风险';
        gradeCls = 'fail';
        detail = '1/' + m + ' 任意 1 人私钥泄露即可转走全部金库资金，失去多签防跑路意义！建议至少提高至 ' + Math.ceil(m * 0.6) + '/' + m + '。';
      } else if (n === m) {
        grade = '高危 · 永久锁死风险';
        gradeCls = 'fail';
        detail = m + '/' + m + ' 容错率为 0！只要任意 1 位成员失联或丢失硬件钱包，金库资产将永久锁死无法动用。建议留出至少 1–2 个容错席位。';
      } else if (ratio < 0.5) {
        grade = '偏弱 · 串谋门槛偏低';
        gradeCls = 'fail';
        detail = n + '/' + m + '（仅 ' + Math.round(ratio * 100) + '% 即可动资），不到半数成员串谋即可转移国库，建议提高签名阈值至过半数（≥' + (Math.floor(m / 2) + 1) + '/' + m + '）。';
      } else if (ratio > 0.78) {
        grade = '偏严 · 活跃度紧张';
        gradeCls = '';
        detail = n + '/' + m + ' 抗串谋极强，但仅允许 ' + lossTol + ' 人离线，跨时区紧急响应可能偏慢。';
      } else {
        detail = n + '/' + m + '（' + Math.round(ratio * 100) + '% 阈值）属于行业最佳实践黄金区间：最多可容忍 ' + lossTol + ' 把私钥丢失不锁死，同时需要至少 ' + n + ' 个独立实体合谋才能动用资金。';
      }

      if ($('sfRatioOut')) $('sfRatioOut').textContent = n + ' / ' + m + '（' + Math.round(ratio * 100) + '%）';
      if ($('sfFaultOut')) $('sfFaultOut').textContent = '可容忍丢失 ' + lossTol + ' 把私钥';
      if ($('sfColludeOut')) $('sfColludeOut').textContent = '需至少 ' + n + ' 人合谋才可动资';
      if ($('sfGradeStamp')) {
        $('sfGradeStamp').textContent = grade;
        $('sfGradeStamp').className = 'stamp-mini ' + gradeCls;
      }

      var checked = 0;
      auditChecks.forEach(function (cb) {
        if (cb.checked) checked++;
        var row = cb.closest('.check-item');
        if (row) row.classList.toggle('checked', cb.checked);
      });
      if ($('sfAuditScore')) $('sfAuditScore').textContent = '防跑路自查完成 ' + checked + ' / ' + auditChecks.length + ' 项';

      if (slotsEl) {
        var html = '';
        for (var i = 1; i <= m; i++) {
          var isQ = i <= n;
          html += '<div class="signer-slot ' + (isQ ? 'quorum' : 'backup') + '">' +
            (isQ ? '🔑 必签 #' + i : '🛡 容错 #' + i) + '</div>';
        }
        slotsEl.innerHTML = html;
      }

      if ($('sfVerdict')) {
        $('sfVerdict').textContent = detail + ' 国库审计项已通过 ' + checked + '/' + auditChecks.length + ' 项。';
        $('sfVerdict').className = 'verdict ' + (gradeCls === 'pass' && checked >= 4 ? 'good' : 'warn');
      }
    }

    [mEl, nEl].concat(auditChecks).forEach(function (el) {
      if (el) { el.addEventListener('input', render); el.addEventListener('change', render); }
    });
    Array.prototype.slice.call(document.querySelectorAll('[data-sf-preset]')).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var parts = (btn.getAttribute('data-sf-preset') || '3/5').split('/');
        if (mEl) mEl.value = parts[1];
        if (nEl) { nEl.max = parts[1]; nEl.value = parts[0]; }
        render();
      });
    });
    render();
  }

  function boot() {
    bindCopyButtons();
    var prod = document.body ? document.body.getAttribute('data-product') : '';
    switch (prod) {
      case 'hub': initHub(); break;
      case 'chainlist-rpc': initChainlistRpc(); break;
      case 'jumper-bridge': initJumperBridge(); break;
      case 'stargate-stable': initStargateStable(); break;
      case 'orbiter-l2': initOrbiterL2(); break;
      case 'across-intent': initAcrossIntent(); break;
      case 'metamask-setup': initMetamaskSetup(); break;
      case 'rabby-security': initRabbySecurity(); break;
      case 'owlracle-gas': initOwlracleGas(); break;
      case 'moonpay-offramp': initMoonpayOfframp(); break;
      case 'safe-multisig': initSafeMultisig(); break;
      default: break;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
