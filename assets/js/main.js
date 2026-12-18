/* Unicrystal site script: i18n + mobile nav + RFQ mailto */
(function(){
  const dict = {
    en: {
      nav_home:'Home',
      nav_products:'Products',
      nav_apps:'Applications',
      nav_cap:'Capabilities',
      nav_about:'About',
      nav_contact:'Contact / RFQ',
      hero_eyebrow:'Optical-Grade Crystals & Wafers',
      hero_title:'Optical-Grade Lithium Niobate<br><span class="accent">Crystals & Wafers</span>',
      hero_desc:'Unicrystal specializes in large-diameter electro-optic crystal growth and precision wafer processing, delivering high-purity, low-striation, low-stress LN/LT materials with uniform doping for photonics, communications, lasers, quantum, and sensing applications worldwide.',
      hero_cta1:'Explore Products',
      hero_cta2:'Request a Quote',
      hero_badge:'Optical Grade · Customizable',
      stat1_num:'3–8"',
      stat1_label:'Wafer Size Range',
      stat2_num:'CLN / SLN',
      stat2_label:'MgO / Custom Doping',
      stat3_num:'2012',
      stat3_label:'Founded',
      prod_eyebrow:'Product Portfolio',
      prod_title:'Crystals & Wafers',
      prod_lead:'A full range of optical-grade lithium niobate and lithium tantalate materials with customizable orientation, doping, and dimensions from R&D to volume.',
      p1_name:'Optical-Grade LN (CLN)',
      p1_desc:'High-uniformity congruent lithium niobate for electro-optic modulators, waveguides, and acousto-optic devices.',
      p2_name:'MgO-Doped LN (MgO:CLN)',
      p2_desc:'Excellent resistance to photorefraction, ideal for high-power laser and nonlinear optics.',
      p3_name:'Stoichiometric LN (SLN)',
      p3_desc:'Near-stoichiometric growth with low defect density for high-performance EO and nonlinear devices.',
      p4_name:'Optical-Grade LT (CLT)',
      p4_desc:'Outstanding electro-optic and piezoelectric properties for communications and SAW devices.',
      p5_name:'Custom-Doped Crystals',
      p5_desc:'Er / Fe / Yb and other doped LN crystals tailored to your specifications.',
      learn_more:'Learn more →',
      apps_eyebrow:'Applications',
      apps_title:'Where Our Materials Work',
      apps_lead:'Lithium niobate and lithium tantalate materials supporting communications, lasers, sensing, and emerging quantum photonics.',
      app1:'Optical Communications & Modulators',
      app1d:'Electro-optic modulators, optical communications, and integrated photonics.',
      app2:'Lasers & Nonlinear Optics',
      app2d:'Frequency conversion, SHG/OPO, high-power laser and nonlinear systems.',
      app3:'Quantum Technologies',
      app3d:'Quantum photonics, single-photon sources, and research-grade materials.',
      app4:'SAW Devices',
      app4d:'High-quality LT/LN substrates for SAW filters and RF devices.',
      app5:'Integrated Photonics / TFLN',
      app5d:'Thin-film and waveguide substrates for next-generation photonic chips.',
      app6:'R&D & Custom Projects',
      app6d:'Prototyping to volume with flexible specs for research and industry, including terahertz and emerging photonics.',
      cap_eyebrow:'Capabilities',
      cap_title:'Manufacturing & Quality',
      cap_lead:'From crystal growth to finished wafers — controlled processes, measurable quality, and responsive customization built around high purity, no striations, low stress, and uniform doping.',
      step1:'Crystal Growth',
      step1d:'Czochralski growth with precise composition and defect control for optical-grade ingots.',
      step2:'Orientation & Slicing',
      step2d:'Accurate X/Y/Z/custom cuts and slicing for consistent wafer geometry.',
      step3:'Lapping & Polishing',
      step3d:'DSP/SSP polishing with low roughness and tight flatness control.',
      step4:'Inspection & Delivery',
      step4d:'Metrology, visual inspection, and protective packaging for global shipment.',
      qa_title:'Quality Commitment',
      qa1:'Incoming material and process control for high-purity crystal growth',
      qa2:'Orientation, thickness, and geometry verification',
      qa3:'Surface, striation, and stress/flatness inspection',
      qa4:'Cleaning and export-ready packaging',
      qa5:'Traceable batch records from ingot to wafer',
      qa6:'ISO 9001:2015 certified; active in LN/LT industry standards development',
      about_eyebrow:'About Unicrystal',
      about_title:'Built for the Optical Future',
      about_p1:'Founded in 2012, Suzhou Unicrystal Technology Co., Ltd. and Jiangxi Unicrystal Technology Co., Ltd. are an R&D-driven manufacturer of optical-grade lithium niobate and lithium tantalate crystals and wafers. With a Suzhou R&D center and Jiangxi production & market service base, we serve global customers in optical communications, lasers, quantum technologies, sensing, and advanced photonics.',
      about_p2:'With in-house crystal growth, processing, and inspection capabilities, we deliver high-purity, low-striation, low-stress materials with uniform doping. We support standard specs and custom requirements — from R&D samples to production volumes.',
      about_pt1:'Suzhou R&D center + Jiangxi production & market service base',
      about_pt2:'High-purity, low-striation, low-stress, uniform-doping LN/LT materials',
      about_pt3:'End-to-end delivery from crystal growth to wafer processing, R&D to volume',
      about_series_title:'Product Series',
      about_series_desc:'We supply optical-grade lithium niobate and lithium tantalate crystals & wafers, with standard and custom specifications for research and volume production.',
      about_series_custom:'Custom Doped LN/LT (Er/Fe/Yb/MgO etc.)',
      about_series_wafer:'3–8" Wafers / Custom Sizes',
      about_lead:'A China-based manufacturer integrating R&D, production, and sales of optical-grade lithium niobate and lithium tantalate materials for global customers.',
      wechat_qr_title:'WeChat',
      wechat_official_qr:'WeChat Official Account',
      wechat_scan_hint:'Scan to contact on WeChat',
      wechat_qr_note:'Scan to connect with Unicrystal.',
      wechat_id_label:'WeChat ID:',
      map_label:'지도:',
      map_open_google:'Google 지도에서 열기',
      cz_furnace:'CZ 퍼니스',
      cz_heater:'히터',
      cz_crucible_rot:'도가니 회전',
      cz_seed:'시드 결정',
      cz_pull:'인상',
      cz_seed_rot:'시드 회전',
      cz_melt:'LiNbO₃ 용융액',
      cz_crucible:'도가니',
      cz_boule:'성장 중인 불',
      cz_pull_rod:'인상 로드',
      cz_title:'초크랄스키(CZ) 결정 성장',
      map_label:'Map:',
      map_open_google:'Open in Google Maps',
      core_materials:'Core Materials',
      map_open_amap:'Open in Amap',
      contact_side_note:'For RFQ, samples, and technical support.',
      spec_material:'Material',
      spec_materials:'Materials',
      spec_thickness:'Thickness',
      spec_surface:'Surface',
      spec_key:'Key Specs',
      spec_apps:'Applications',
      spec_example:'Example',
      ds_cln:'CLN product datasheet (click to view full size)',
      ds_mgo:'MgO:CLN product datasheet (click to view full size)',
      ds_sln:'SLN product datasheet (click to view full size)',
      ds_clt:'CLT product datasheet (click to view full size)',
      ds_custom:'MgO:LT / custom doped product datasheet (click to view full size)',
      pill_optical_waveguide:'Optical / Waveguide',
      pill_low_stress:'Low stress',
      pill_custom_cut:'Custom cut',
      pill_high_power:'High power',
      pill_nonlinear:'Nonlinear optics',
      pill_near_stoich:'Near-stoichiometric',
      pill_low_coercive:'Low coercive field',
      pill_optical_lt:'Optical LT',
      pill_rd_volume:'R&D to volume',
      td_use_cln:'Optical / waveguide, EO modulator, integrated photonics',
      td_use_mgo:'High-power laser, SHG, nonlinear optics',
      td_use_sln:'High-performance EO / nonlinear devices',
      td_use_clt:'Optical / SAW / pyroelectric applications',
      td_use_custom:'Research & specialized devices',
      td_dope_cln:'Congruent (undoped)',
      td_dope_mgo:'MgO (e.g. 5 mol%)',
      td_dope_sln:'Near-stoichiometric',
      td_dope_clt:'Congruent',
      td_dope_custom:'Er / Fe / Yb / Zn / Nd ...',
      td_prod_custom:'Custom Doped LN',
      cz_furnace:'CZ FURNACE',
      cz_heater:'HEATER',
      cz_crucible_rot:'CRUCIBLE ROTATION',
      cz_seed:'SEED',
      cz_pull:'PULL',
      cz_seed_rot:'SEED ROTATION',
      cz_melt:'LiNbO₃ MELT',
      cz_crucible:'CRUCIBLE',
      cz_boule:'GROWING BOULE',
      cz_pull_rod:'PULL ROD',
      cz_title:'CZOCHRALSKI (CZ) CRYSTAL GROWTH',
      cta_title:'Need a custom LN/LT specification?',
      cta_desc:'Send your material, size, orientation, and quantity requirements. Our team will respond quickly with a technical quotation.',
      cta_btn:'Contact Sales',
      page_products_title:'Crystals & Wafers',
      page_products_desc:'Optical-grade lithium niobate and lithium tantalate products for communications, lasers, and integrated photonics.',
      th_product:'Product',
      th_grade:'Grade / Doping',
      th_orient:'Orientation',
      th_size:'Size',
      th_dopant:'Typical Use',
      spec_title:'Typical Specifications (Customizable)',
      spec_note:'* Specifications are customizable. Contact us for detailed datasheets and tolerance requirements.',
      contact_eyebrow:'Contact & RFQ',
      contact_title:'Get a Quote',
      contact_lead:'Tell us your specifications. We\'ll respond with pricing, lead time, and technical support.',
      contact_info:'Contact Information',
      addr_label:'Address',
      company_label:'Company',
      addr_val:'No. 503 Honglong Ave., Lianxi District, Jiujiang, Jiangxi, China 332000',
      locations_title:'Our Locations',
      addr_prod_label:'Production & Market Service Base',
      addr_rd_label:'R&D Center',
      addr_prod_val:'No. 503 Honglong Ave., Lianxi District, Jiujiang, Jiangxi, China 332000',
      addr_rd_val:'No. 265 Jinshajiang Road, Suzhou New District, Jiangsu, China',
      map_prod_note:'Map: No. 503 Honglong Ave., Lianxi District, Jiujiang, Jiangxi, China (production & market service base).',
      map_rd_note:'Map: No. 265 Jinshajiang Road, Suzhou New District, Jiangsu, China (R&D center).',
      phone_label:'Phone / WhatsApp',
      email_label:'Email',
      wechat_label:'WeChat / QQ',
      form_title:'Request for Quotation',
      f_name:'Name *',
      f_email:'Email *',
      f_company:'Company',
      f_phone:'Phone / WhatsApp',
      f_product:'Product Interest',
      f_qty:'Quantity / Size',
      f_msg:'Specifications / Message *',
      f_submit:'Send Inquiry',
      f_note:'This form opens your email client (no backend required). You can also email us directly.',
      opt_cln:'Optical-Grade LN (CLN)',
      opt_mgo:'MgO-Doped LN',
      opt_sln:'Stoichiometric LN (SLN)',
      opt_clt:'Optical-Grade LT (CLT)',
      opt_custom:'Custom / Other',
      footer_desc:'Manufacturer of optical-grade lithium niobate and lithium tantalate crystals & wafers for photonics, communications, and quantum technologies.',
      footer_products:'Products',
      footer_company:'Company',
      footer_contact:'Contact',
      footer_copy:'© 2026 Suzhou Unicrystal Technology Co., Ltd. / Jiangxi Unicrystal Technology Co., Ltd. All rights reserved.'
    },
    zh: {
      nav_home:'首页',
      nav_products:'产品中心',
      nav_apps:'应用领域',
      nav_cap:'制造能力',
      nav_about:'关于我们',
      nav_contact:'联系询价',
      hero_eyebrow:'光学级晶体与晶圆',
      hero_title:'光学级铌酸锂<br><span class="accent">晶体与晶圆</span>',
      hero_desc:'匀晶光电专注于大直径电光晶体生长与精密晶圆加工，为全球光通信、激光、量子、传感与集成光子客户提供高纯度、无条纹、低应力、掺杂均匀的 LN/LT 材料。',
      hero_cta1:'查看产品',
      hero_cta2:'获取报价',
      hero_badge:'光学级 · 可定制',
      stat1_num:'3–8"',
      stat1_label:'晶圆尺寸范围',
      stat2_num:'CLN / SLN',
      stat2_label:'MgO / 定制掺杂',
      stat3_num:'2012',
      stat3_label:'成立年份',
      prod_eyebrow:'产品组合',
      prod_title:'晶体与晶圆',
      prod_lead:'提供全系列光学级铌酸锂与钽酸锂材料，支持取向、掺杂与尺寸定制，覆盖研发到量产。',
      p1_name:'光学级铌酸锂 (CLN)',
      p1_desc:'高均匀性同成分铌酸锂，适用于电光调制器、波导及声光器件。',
      p2_name:'掺镁铌酸锂 (MgO:CLN)',
      p2_desc:'优异的抗光折变性能，适用于高功率激光与非线性光学应用。',
      p3_name:'化学计量比铌酸锂 (SLN)',
      p3_desc:'近化学计量比生长，缺陷密度低，适用于高性能电光与非线性器件。',
      p4_name:'光学级钽酸锂 (CLT)',
      p4_desc:'具备优异电光与压电性能，适用于通信与声表面波器件。',
      p5_name:'定制掺杂晶体',
      p5_desc:'可按需求提供 Er / Fe / Yb 等掺杂 LN 晶体与定制方案。',
      learn_more:'了解更多 →',
      apps_eyebrow:'应用领域',
      apps_title:'材料赋能的应用场景',
      apps_lead:'铌酸锂与钽酸锂材料广泛应用于光通信、激光、传感及新兴量子光子技术。',
      app1:'光通信与调制器',
      app1d:'电光调制器、光通信系统及集成光子器件。',
      app2:'激光与非线性光学',
      app2d:'倍频/光参量转换（SHG/OPO）、高功率激光与非线性系统。',
      app3:'量子技术',
      app3d:'量子光子、单光子源及科研级材料。',
      app4:'声表面波器件',
      app4d:'用于 SAW 滤波器与射频器件的高质量 LT/LN 衬底。',
      app5:'集成光子 / TFLN',
      app5d:'面向下一代光子芯片的薄膜与波导衬底。',
      app6:'研发与定制项目',
      app6d:'从原型到量产，灵活支持科研与工业定制规格，包括太赫兹与新兴光子应用。',
      cap_eyebrow:'制造能力',
      cap_title:'制造与质量控制',
      cap_lead:'从晶体生长到成品晶圆——工艺可控、质量可测、响应快速，围绕“高纯度、无条纹、低应力、掺杂均匀”持续交付。',
      step1:'晶体生长',
      step1d:'采用提拉法生长，精准控制成分与缺陷，获得光学级晶体。',
      step2:'定向与切片',
      step2d:'精确 X/Y/Z/定制取向切割，保证晶圆几何一致性。',
      step3:'研磨与抛光',
      step3d:'提供 DSP/SSP 抛光，粗糙度低、平整度可控。',
      step4:'检测与交付',
      step4d:'计量检测、外观检查与出口包装，支持全球交付。',
      qa_title:'质量承诺',
      qa1:'来料与过程控制，保障高纯度晶体生长',
      qa2:'取向、厚度与几何尺寸验证',
      qa3:'表面、条纹与应力/平整度检测',
      qa4:'清洗与出口级包装',
      qa5:'从晶棒到晶圆的批次可追溯记录',
      qa6:'通过 ISO 9001:2015 质量体系认证，并参与铌酸锂相关行业标准制定',
      about_eyebrow:'关于匀晶光电',
      about_title:'面向光学未来而生',
      about_p1:'苏州匀晶光电技术有限公司 / 江西匀晶光电技术有限公司成立于 2012 年，是专注于光学级铌酸锂、钽酸锂晶体与晶圆的研产销一体制造商。公司以苏州研发中心与江西生产及市场服务基地协同发展，服务全球光通信、激光、量子技术、传感与先进光子客户。',
      about_p2:'我们具备晶体生长、加工与检测能力，持续提供高纯度、无条纹、低应力、掺杂均匀的材料；支持标准规格与定制需求，从研发样品到批量供货。',
      about_pt1:'苏州研发中心 + 江西生产与市场服务基地',
      about_pt2:'高纯度、无条纹、低应力、掺杂均匀的 LN/LT 材料',
      about_pt3:'从晶体生长到晶圆加工，覆盖研发到量产',
      about_series_title:'产品系列',
      about_series_desc:'我们提供光学级铌酸锂与钽酸锂晶体及晶圆，覆盖标准规格与定制需求，支持从研发到量产。',
      about_series_custom:'定制掺杂 LN/LT（Er/Fe/Yb/MgO 等）',
      about_series_wafer:'3–8英寸晶圆 / 定制尺寸',
      about_lead:'专注于光学级铌酸锂与钽酸锂材料的中国制造商，集研发、生产与销售于一体，服务全球客户。',
      wechat_qr_title:'微信',
      wechat_official_qr:'微信公众号',
      wechat_scan_hint:'扫一扫添加微信联系',
      wechat_qr_note:'扫码与匀晶光电联系。',
      wechat_id_label:'微信号：',
      map_label:'地图：',
      map_open_google:'在 Google 地图中打开',
      map_open_amap:'在高德地图中打开',
      spec_material:'材料',
      spec_materials:'材料',
      spec_thickness:'厚度',
      spec_surface:'表面',
      spec_key:'关键指标',
      spec_apps:'应用',
      spec_example:'示例',
      ds_cln:'CLN 产品单页（点击查看大图）',
      ds_mgo:'MgO:CLN 产品单页（点击查看大图）',
      ds_sln:'SLN 产品单页（点击查看大图）',
      ds_clt:'CLT 产品单页（点击查看大图）',
      ds_custom:'MgO:LT / 定制掺杂产品单页（点击查看大图）',
      pill_optical_waveguide:'光学 / 波导级',
      pill_low_stress:'低应力',
      pill_custom_cut:'定制切型',
      pill_high_power:'高功率',
      pill_nonlinear:'非线性光学',
      pill_near_stoich:'近化学计量比',
      pill_low_coercive:'低矫顽场',
      pill_optical_lt:'光学级 LT',
      pill_rd_volume:'研发到量产',
      td_use_cln:'光学/波导、电光调制器、集成光子',
      td_use_mgo:'高功率激光、SHG、非线性光学',
      td_use_sln:'高性能电光/非线性器件',
      td_use_clt:'光学/SAW/热释电应用',
      td_use_custom:'科研与专用器件',
      td_dope_cln:'同成分（未掺杂）',
      td_dope_mgo:'MgO（如 5 mol%）',
      td_dope_sln:'近化学计量比',
      td_dope_clt:'同成分',
      td_dope_custom:'Er / Fe / Yb / Zn / Nd 等',
      td_prod_custom:'定制掺杂 LN',
      cz_furnace:'CZ 炉体',
      cz_heater:'加热器',
      cz_crucible_rot:'坩埚旋转',
      cz_seed:'籽晶',
      cz_pull:'提拉',
      cz_seed_rot:'籽晶旋转',
      cz_melt:'LiNbO₃ 熔体',
      cz_crucible:'坩埚',
      cz_boule:'生长中的晶锭',
      cz_pull_rod:'提拉杆',
      cz_title:'直拉法（Czochralski / CZ）晶体生长',
      cta_title:'需要定制 LN/LT 规格？',
      cta_desc:'请发送您的材料、尺寸、取向及数量需求，我们将快速提供技术报价。',
      cta_btn:'联系销售',
      page_products_title:'晶体与晶圆',
      page_products_desc:'面向光通信、激光与集成光子的光学级铌酸锂/钽酸锂产品。',
      th_product:'产品',
      th_grade:'等级 / 掺杂',
      th_orient:'取向',
      th_size:'尺寸',
      th_dopant:'典型用途',
      spec_title:'典型规格（可定制）',
      spec_note:'* 以上规格可定制。欢迎联系我们获取详细参数表与公差要求。',
      contact_eyebrow:'联系与询价',
      contact_title:'获取报价',
      contact_lead:'告诉我们您的规格需求，我们将提供报价、交期与技术支持。',
      contact_info:'联系信息',
      addr_label:'地址',
      company_label:'公司',
      addr_val:'中国江西省九江市濂溪区洪垅大道503号 332000',
      locations_title:'我们的基地与中心',
      addr_prod_label:'生产与市场服务基地',
      addr_rd_label:'研发中心',
      addr_prod_val:'中国江西省九江市濂溪区洪垅大道503号 332000',
      addr_rd_val:'中国江苏省苏州市高新区金沙江路265号',
      map_prod_note:'地图：江西省九江市濂溪区洪垅大道503号（生产与市场服务基地）。',
      map_rd_note:'地图：江苏省苏州市高新区金沙江路265号（研发中心）。',
      contact_side_note:'用于询价、样品申请与技术支持。',
      phone_label:'电话 / WhatsApp',
      email_label:'邮箱',
      wechat_label:'微信 / QQ',
      form_title:'询价表单',
      f_name:'姓名 *',
      f_email:'邮箱 *',
      f_company:'公司',
      f_phone:'电话 / WhatsApp',
      f_product:'意向产品',
      f_qty:'数量 / 尺寸',
      f_msg:'规格需求 / 留言 *',
      f_submit:'发送询价',
      f_note:'该表单将打开您的邮件客户端（无需后端）。您也可以直接发送邮件。',
      opt_cln:'光学级铌酸锂 (CLN)',
      opt_mgo:'掺镁铌酸锂 (MgO:LN)',
      opt_sln:'化学计量比铌酸锂 (SLN)',
      opt_clt:'光学级钽酸锂 (CLT)',
      opt_custom:'定制 / 其他',
      footer_desc:'面向光子、通信与量子技术的光学级铌酸锂与钽酸锂晶体及晶圆生产制造商。',
      footer_products:'产品',
      footer_company:'公司',
      footer_contact:'联系',
      footer_copy:'© 2026 苏州匀晶光电技术有限公司 / 江西匀晶光电技术有限公司 版权所有。'
    }
  };

  const supported = Object.keys(dict);
  function getLang(){
    const url = new URL(location.href);
    const q = (url.searchParams.get('lang') || '').toLowerCase();
    if(supported.includes(q)) { localStorage.setItem('uc_lang', q); return q; }
    const saved = (localStorage.getItem('uc_lang') || '').toLowerCase();
    if(supported.includes(saved)) return saved;
    const nav = (navigator.language || 'en').toLowerCase();
    if(nav.startsWith('zh')) return 'zh';
    return 'en';
  }
  function t(key){
    const lang = getLang();
    return (dict[lang] && dict[lang][key]) || dict.en[key] || '';
  }
  function setLang(lang){
    if(!supported.includes(lang)) lang='en';
    localStorage.setItem('uc_lang', lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    // refresh page to ensure all sections/pages switch cleanly
    location.href = url.pathname.split('/').pop() + url.search + url.hash;
  }
  function applyI18n(){
    const lang=getLang();
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const k = el.getAttribute('data-i18n');
      const v = t(k);
      if(v !== undefined && v !== '') {
        const tag = (el.tagName || '').toLowerCase();
        if(tag === 'text' || tag === 'tspan' || tag === 'title') el.textContent = v;
        else el.innerHTML = v;
      }
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{
      const k = el.getAttribute('data-i18n-placeholder');
      if(t(k)) el.setAttribute('placeholder', t(k));
    });
    document.querySelectorAll('.lang-select').forEach(sel=>{ sel.value = lang; });
    document.querySelectorAll('a[data-keep-lang]').forEach(a=>{
      const href = a.getAttribute('href');
      if(!href || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      if(href.startsWith('#')) return;
      try {
        const url = new URL(href, location.href);
        url.searchParams.set('lang', lang);
        a.setAttribute('href', url.pathname.split('/').pop() + url.search + url.hash);
      } catch(e) {}
    });
    // map switch: zh -> AMap, others -> Google Maps
    const isZh = lang === 'zh';
    document.querySelectorAll('[data-map="amap"]').forEach(el=>{ el.style.display = isZh ? '' : 'none'; });
    document.querySelectorAll('[data-map="google"]').forEach(el=>{ el.style.display = isZh ? 'none' : ''; });
    document.querySelectorAll('[data-map-note="amap"]').forEach(el=>{ el.style.display = isZh ? '' : 'none'; });
    document.querySelectorAll('[data-map-note="google"]').forEach(el=>{ el.style.display = isZh ? 'none' : ''; });
  }

  function bind(){
    const toggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    if(toggle && nav){
      toggle.addEventListener('click', ()=>{ nav.classList.toggle('open'); toggle.setAttribute('aria-expanded', nav.classList.contains('open')); });
      // mobile submenu toggle
      nav.querySelectorAll('.nav-item > a').forEach(a=>{
        a.addEventListener('click', (e)=>{
          if(window.innerWidth <= 760){
            e.preventDefault();
            const item = a.parentElement;
            nav.querySelectorAll('.nav-item').forEach(i=>{ if(i!==item) i.classList.remove('open'); });
            item.classList.toggle('open');
          }
        });
      });
      nav.querySelectorAll('.submenu a, .nav > a').forEach(a=>a.addEventListener('click', ()=>{ nav.classList.remove('open'); nav.querySelectorAll('.nav-item').forEach(i=>i.classList.remove('open')); }));
    }
    document.querySelectorAll('.lang-select').forEach(sel=>{
      sel.addEventListener('change', e=> setLang(e.target.value));
    });

    const form = document.getElementById('rfqForm');
    if(form){
      form.addEventListener('submit', function(e){
        e.preventDefault();
        const fd = new FormData(form);
        const name = (fd.get('name')||'').toString().trim();
        const email = (fd.get('email')||'').toString().trim();
        const company = (fd.get('company')||'').toString().trim();
        const phone = (fd.get('phone')||'').toString().trim();
        const product = (fd.get('product')||'').toString().trim();
        const qty = (fd.get('quantity')||'').toString().trim();
        const msg = (fd.get('message')||'').toString().trim();
        const subject = encodeURIComponent('[RFQ] ' + (product||'LN/LT') + ' - ' + (company||name||'Inquiry'));
        const body = encodeURIComponent(
`Name: ${name}
Email: ${email}
Company: ${company}
Phone/WhatsApp: ${phone}
Product: ${product}
Quantity/Size: ${qty}

Requirements:
${msg}

--
Sent from unicrystal.cn website`
        );
        window.location.href = `mailto:LN_OPT@Outlook.com?subject=${subject}&body=${body}`;
        const status = document.getElementById('formStatus');
        if(status){
          const lang=getLang();
          const m = {en:'Your email client should open. If not, please email LN_OPT@Outlook.com directly.', zh:'将打开您的邮件客户端；如未打开，请直接发送邮件至 LN_OPT@Outlook.com。'};
          status.textContent = m[lang] || m.en;
        }
      });
    }
  }

  function init(){ bind(); applyI18n(); }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
