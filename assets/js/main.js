/* Unicrystal site script: i18n + mobile nav + RFQ mailto */
(function(){
  const dict = {
    en: {
      nav_home:'Home',
      nav_products:'Products',
      nav_apps:'Applications',
      nav_cap:'Capabilities',
      nav_about_company:'About the Company',
      nav_about_quality:'Quality (ISO 9001)',
      nav_about_export:'Export Control',
      nav_about:'About',
      nav_contact:'Contact / RFQ',
      hero_eyebrow:'Optical-Grade Crystals & Wafers',
      hero_title:'Optical-Grade Lithium Niobate<br><span class="accent">Crystals & Wafers</span>',
      hero_desc:'Founded in 2012, Unicrystal focuses on large-diameter electro-optic crystal growth and precision wafer processing, supplying global customers in optical communications, lasers, quantum, sensing, and integrated photonics with high-purity, striation-free, low-stress, uniformly doped lithium niobate (LN), lithium tantalate (LT), and related doped crystals and wafer materials.',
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
      addr_val:'No. 503 Honglong Ave., Lianxi District, Jiujiang, Jiangxi, China',
      locations_title:'Our Locations',
      addr_prod_label:'Production & Market Service Center',
      addr_rd_label:'R&D and Innovation Center',
      addr_prod_val:'No. 503 Honglong Ave., Lianxi District, Jiujiang, Jiangxi, China',
      addr_rd_val:'No. 265 Jinshajiang Road, Suzhou New District, Jiangsu, China',
      map_prod_note:'Map: No. 503 Honglong Ave., Lianxi District, Jiujiang, Jiangxi, China (Production & Market Service Center).',
      map_rd_note:'Map: No. 265 Jinshajiang Road, Suzhou New District, Jiangsu, China (R&D and Innovation Center).',
      phone_label:'Tel / WeChat',
      email_label:'Email',
      social_card_wechat:'WeChat',
      social_card_official:'Official',
      social_card_x:'X',
      social_card_x_note:'Unicrystal on X',
      form_title:'Request for Quotation',
      f_name:'Name *',
      f_email:'Email *',
      f_company:'Company',
      f_phone:'Tel / WeChat',
      f_country:'Country / Region',
      f_country_ph:'e.g. China / USA / Germany',
      f_city:'City',
      f_city_ph:'e.g. Shanghai / San Jose',
      f_product:'Product Interest',
      f_qty:'Quantity / Size',
      f_msg:'Specifications / Message *',
      f_submit:'Send Inquiry',
      f_verify_label:'Human verification',
      f_verify_ph:'Answer',
      f_mailto_ready:'Your email client should open. If not, please email Uni.Sales@outlook.com directly.',
      spam_blocked:'Submission blocked by anti-spam check. Please contact us by email directly.',
      spam_fast:'Please take a moment to complete the form before submitting.',
      spam_verify:'Incorrect verification answer. Please try the new question.',
      spam_fields:'Please check your name and email address.',
      spam_content:'Your message contains content blocked by the anti-spam filter. Please remove links or promotional text.',
      spam_rate:'Too many submissions in a short time. Please try again later or email us directly.',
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
      footer_quality:'Quality (ISO 9001)',
      footer_tel_label:'Tel/WeChat',
      footer_email_label:'E-mail',
      quality_eyebrow:'Quality',
      quality_title:'Quality (ISO 9001)',
      quality_lead:'The quality management system of Unicrystal is certified to ISO 9001:2015.',
      quality_sub:'Quality Management System Certificate (official CNCA record)',
      quality_k_certno:'Certificate No.',
      quality_k_holder:'Certificate holder',
      quality_k_standard:'Standard',
      quality_k_scope:'Scope',
      quality_k_address:'Addresses',
      quality_v_holder:'Jiangxi Unicrystal Technology Co., Ltd.',
      quality_v_scope:'Production and sales of lithium niobate and lithium tantalate crystal series products',
      quality_v_address:'Registered: No. 121 Changcheng Road, Hengsheng Science Park, Jiujiang Economic &amp; Technological Development Zone, Jiujiang, Jiangxi, China<br>Production: No. 503 Honglong Ave., Lianxi District, Jiujiang, Jiangxi, China',
      quality_view_cnca:'View Official CNCA Record',
      quality_note:'Certificate information is based on the official CNCA certification record. You may also contact us for verification.',
      iso_view_details:'View Certification Details',
      iso_view:'View Certificate (PDF)',
      iso_title:'ISO 9001:2015 Certified',
      iso_desc:'Our quality management system is certified to ISO 9001:2015, covering the production and sales of lithium niobate and lithium tantalate crystal series products.',
      footer_export:'Export Control',
      stat4_num:'ISO 9001',
      stat4_label:'Certified Quality System',
      export_page_title:'Export Control',
      export_page_lead:'Compliance statement for international sales, delivery, and end-use screening.',
      export_eyebrow:'Compliance',
      export_title:'Export Control & Compliance Statement',
      export_p1:'Unicrystal (Suzhou Unicrystal Technology Co., Ltd. / Jiangxi Unicrystal Technology Co., Ltd.) supplies optical-grade lithium niobate and lithium tantalate crystals and wafers for lawful civil and commercial applications. We conduct international business in accordance with applicable laws and regulations of the People\'s Republic of China, including export control, customs, and sanctions-related compliance requirements.',
      export_p2:'Depending on product specifications, end use, end user, and destination, certain items or transactions may be subject to export licensing, approval, or other regulatory procedures under Chinese law. Where required, shipment and delivery arrangements will proceed only after the necessary review and authorization have been completed.',
      export_p3:'We may request end-user/end-use information, supporting documents, and compliance declarations as part of our due diligence and screening process. Unicrystal reserves the right to decline or suspend quotations, orders, or shipments if a transaction may involve prohibited or restricted end uses, sanctioned or denied parties, or other compliance risks.',
      export_p4:'Delivery timelines provided in quotations are indicative and may be adjusted based on compliance review, licensing/approval requirements, or changes in applicable regulations. For compliance-related questions regarding a specific inquiry, please contact us before placing an order.',
      export_note_title:'Note:',
      export_note_body:'This statement is for general information only and does not constitute legal advice. Applicable requirements may vary by product, destination, end user, and end use.',
      export_contact_btn:'Contact Us for Compliance Questions',
      export_download_btn:'Download Compliance Commitment (PDF)',
      wechat_qr_label:'Scan WeChat QR',
      official_qr_label:'WeChat Official Account',
      official_qr_note:'Scan for updates',
      wechat_label:'WeChat',
      footer_copy:'© 2026 Suzhou Unicrystal Technology Co., Ltd. / Jiangxi Unicrystal Technology Co., Ltd. All rights reserved.',
      share_wechat:'WeChat',
      share_wechat_title:'Share via WeChat',
      share_wechat_note:'Scan with WeChat, then tap ··· to share with friends or Moments',
      share_wechat_inapp:'Tap the top-right ··· to share with friends or Moments',
      share_back:'Back',
      share_site:'Share Website',
      share_products:'Share Product Center',
      share_title:'Share Unicrystal',
      share_copy:'Copy link',
      share_copied:'Link copied',
      share_email:'E-mail',
      share_native:'More options',
      share_fail:'Copy failed — please copy the link manually'
    },

    zh: {
      nav_home:'首页',
      nav_products:'产品中心',
      nav_apps:'应用领域',
      nav_cap:'制造能力',
      nav_about_company:'关于公司',
      nav_about_quality:'体系认证',
      nav_about_export:'出口管制',
      nav_about:'关于我们',
      nav_contact:'联系询价',
      hero_eyebrow:'光学级晶体与晶圆',
      hero_title:'光学级铌酸锂<br><span class="accent">晶体与晶圆</span>',
      hero_desc:'匀晶光电成立于2012年，专注于大直径电光晶体生长与精密晶圆加工，为全球光通信、激光、量子、传感与集成光子客户提供高纯度、无脉理、低应力、掺杂均匀的铌酸锂LN、钽酸锂LT以及相关掺杂晶体与晶圆材料',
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
      about_p1:'苏州匀晶光电技术有限公司 / 江西匀晶光电技术有限公司成立于 2012 年，是专注于光学级铌酸锂、钽酸锂晶体与晶圆的研产销一体制造商。公司以苏州研发与创新中心与江西生产及市场服务中心协同发展，服务全球光通信、激光、量子技术、传感与先进光子客户。',
      about_p2:'我们具备晶体生长、加工与检测能力，持续提供高纯度、无条纹、低应力、掺杂均匀的材料；支持标准规格与定制需求，从研发样品到批量供货。',
      about_pt1:'苏州研发与创新中心 + 江西生产与市场服务中心',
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
      core_materials:'核心材料',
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
      addr_val:'中国江西省九江市濂溪区洪垅大道503号',
      locations_title:'我们的基地与中心',
      addr_prod_label:'生产与市场服务中心',
      addr_rd_label:'研发与创新中心',
      addr_prod_val:'中国江西省九江市濂溪区洪垅大道503号',
      addr_rd_val:'中国江苏省苏州市高新区金沙江路265号',
      map_prod_note:'地图：江西省九江市濂溪区洪垅大道503号（生产与市场服务中心）。',
      map_rd_note:'地图：江苏省苏州市高新区金沙江路265号（研发与创新中心）。',
      contact_side_note:'用于询价、样品申请与技术支持。',
      phone_label:'电话 / 微信',
      email_label:'邮箱',
      social_card_wechat:'微信',
      social_card_official:'公众号',
      social_card_x:'X',
      social_card_x_note:'Unicrystal 的 X 主页',
      form_title:'询价表单',
      f_name:'姓名 *',
      f_email:'邮箱 *',
      f_company:'公司',
      f_phone:'电话 / 微信',
      f_country:'国家/地区',
      f_country_ph:'例如：中国 / 美国 / 德国',
      f_city:'城市',
      f_city_ph:'例如：上海 / 苏州',
      f_product:'意向产品',
      f_qty:'数量 / 尺寸',
      f_msg:'规格需求 / 留言 *',
      f_submit:'发送询价',
      f_verify_label:'人机验证',
      f_verify_ph:'请输入答案',
      f_mailto_ready:'将打开您的邮件客户端；如未打开，请直接发送邮件至 Uni.Sales@outlook.com。',
      spam_blocked:'已被反垃圾邮件检查拦截，请直接通过邮箱联系我们。',
      spam_fast:'请稍作填写后再提交，以防自动程序发送。',
      spam_verify:'验证答案不正确，请根据新题目重新输入。',
      spam_fields:'请检查姓名和邮箱格式。',
      spam_content:'内容触发反垃圾邮件过滤，请删除链接或推广文字后重试。',
      spam_rate:'短时间内提交过于频繁，请稍后再试或直接发送邮件。',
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
      footer_quality:'质量认证（ISO 9001）',
      footer_tel_label:'电话/微信',
      footer_email_label:'邮箱',
      quality_eyebrow:'质量认证',
      quality_title:'质量认证（ISO 9001）',
      quality_lead:'匀晶光电的质量管理体系已通过 ISO 9001:2015 认证。',
      quality_sub:'质量管理体系认证证书（国家认监委官方备案）',
      quality_k_certno:'证书编号',
      quality_k_holder:'证书持有者',
      quality_k_standard:'标准',
      quality_k_scope:'认证范围',
      quality_k_address:'地址',
      quality_v_holder:'江西匀晶光电技术有限公司',
      quality_v_scope:'铌酸锂、钽酸锂晶体系列产品的生产和销售',
      quality_v_address:'注册地址：江西省九江市经济技术开发区长城路121号恒盛科技园<br>生产经营地址：中国江西省九江市濂溪区洪垅大道503号',
      quality_view_cnca:'查看国家认监委官方备案',
      quality_note:'证书信息以国家认监委（CNCA）官方备案记录为准；如需核验，也可联系我们。',
      iso_view_details:'查看认证详情',
      iso_view:'查看证书（PDF）',
      iso_title:'通过 ISO 9001:2015 认证',
      iso_desc:'我们的质量管理体系通过 ISO 9001:2015 认证，覆盖铌酸锂、钽酸锂晶体系列产品的生产和销售。',
      footer_export:'出口管制',
      stat4_num:'ISO 9001',
      stat4_label:'体系认证',
      export_page_title:'出口管制',
      export_page_lead:'面向国际销售、交付与最终用途审查的合规声明。',
      export_eyebrow:'合规声明',
      export_title:'出口管制与合规声明',
      export_p1:'苏州匀晶光电技术有限公司 / 江西匀晶光电技术有限公司（Unicrystal）向全球客户提供光学级铌酸锂、钽酸锂晶体及晶圆产品，产品用于合法的民用及商业用途。我们依据中华人民共和国适用法律法规开展国际业务，包括出口管制、海关及与制裁相关的合规要求。',
      export_p2:'根据产品规格、最终用途、最终用户及目的地/地区的不同，相关物项或交易可能适用中国法律项下的出口许可、审批或其他监管程序。如适用，我们将在完成必要的合规审查与授权后，再安排发货与交付。',
      export_p3:'作为尽职调查与筛查流程的一部分，我们可能要求客户提供最终用户/最终用途信息、支持文件及合规声明。若交易可能涉及被禁止或受限制的最终用途、受制裁或被拒绝交易对象，或存在其他合规风险，匀晶光电保留拒绝或暂停报价、订单或发货的权利。',
      export_p4:'报价中提供的交付周期仅供参考，可能因合规审查、许可/审批要求或适用法规变化而调整。如您对具体询价涉及的合规问题有疑问，请在下单前与我们联系。',
      export_note_title:'提示：',
      export_note_body:'本声明仅供一般信息参考，不构成法律意见。具体适用要求可能因产品、目的地、最终用户及最终用途而异。',
      export_contact_btn:'联系咨询合规问题',
      export_download_btn:'下载出口管制合规承诺书（PDF）',
      wechat_qr_label:'扫码添加微信',
      official_qr_label:'微信公众号',
      official_qr_note:'扫码关注获取动态',
      wechat_label:'微信',
      footer_copy:'© 2026 苏州匀晶光电技术有限公司 / 江西匀晶光电技术有限公司 版权所有。',
      share_wechat:'微信',
      share_wechat_title:'微信分享',
      share_wechat_note:'用微信扫码后，点击右上角 ··· 分享给好友或朋友圈',
      share_wechat_inapp:'点击右上角 ··· 分享给好友或朋友圈',
      share_back:'返回',
      share_site:'分享官网',
      share_products:'分享产品中心',
      share_title:'分享匀晶光电',
      share_copy:'复制链接',
      share_copied:'链接已复制',
      share_email:'邮件分享',
      share_native:'更多分享方式',
      share_fail:'复制失败，请手动复制链接'
    },
    'zh-TW': {
      nav_home:'首頁',
      nav_products:'產品中心',
      nav_apps:'應用領域',
      nav_cap:'製造能力',
      nav_about_company:'關於公司',
      nav_about_quality:'體系認證',
      nav_about_export:'出口管制',
      nav_about:'關於我們',
      nav_contact:'聯絡詢價',
      hero_eyebrow:'光學級晶體與晶圓',
      hero_title:'光學級鈮酸鋰<br><span class="accent">晶體與晶圓</span>',
      hero_desc:'勻晶光電成立於2012年，專注於大直徑電光晶體生長與精密晶圓加工，為全球光通訊、雷射、量子、感測與積體光子客戶提供高純度、無脈理、低應力、摻雜均勻的鈮酸鋰LN、鉭酸鋰LT以及相關摻雜晶體與晶圓材料',
      hero_cta1:'查看產品',
      hero_cta2:'獲取報價',
      hero_badge:'光學級 · 可客製',
      stat1_num:'3–8"',
      stat1_label:'晶圓尺寸範圍',
      stat2_num:'CLN / SLN',
      stat2_label:'MgO / 客製摻雜',
      stat3_num:'2012',
      stat3_label:'成立年份',
      prod_eyebrow:'產品組合',
      prod_title:'晶體與晶圓',
      prod_lead:'提供全系列光學級鈮酸鋰與鉭酸鋰材料，支援取向、摻雜與尺寸客製，覆蓋研發到量產。',
      p1_name:'光學級鈮酸鋰 (CLN)',
      p1_desc:'高均勻性同成分鈮酸鋰，適用於電光調變器、波導及聲光元件。',
      p2_name:'摻鎂鈮酸鋰 (MgO:CLN)',
      p2_desc:'優異的抗光折變性能，適用於高功率雷射與非線性光學應用。',
      p3_name:'化學計量比鈮酸鋰 (SLN)',
      p3_desc:'近化學計量比生長，缺陷密度低，適用於高性能電光與非線性元件。',
      p4_name:'光學級鉭酸鋰 (CLT)',
      p4_desc:'具備優異電光與壓電性能，適用於通訊與聲表面波元件。',
      p5_name:'客製摻雜晶體',
      p5_desc:'可依需求提供 Er / Fe / Yb 等摻雜 LN 晶體與客製方案。',
      learn_more:'了解更多 →',
      apps_eyebrow:'應用領域',
      apps_title:'材料賦能的應用場景',
      apps_lead:'鈮酸鋰與鉭酸鋰材料廣泛應用於光通訊、雷射、感測及新興量子光子技術。',
      app1:'光通訊與調變器',
      app1d:'電光調變器、光通訊系統及積體光子元件。',
      app2:'雷射與非線性光學',
      app2d:'倍頻/光參量轉換（SHG/OPO）、高功率雷射與非線性系統。',
      app3:'量子技術',
      app3d:'量子光子、單光子源及科研級材料。',
      app4:'聲表面波元件',
      app4d:'用於 SAW 濾波器與射頻元件的高品質 LT/LN 基板。',
      app5:'積體光子 / TFLN',
      app5d:'面向下一代光子晶片的薄膜與波導基板。',
      app6:'研發與客製專案',
      app6d:'從原型到量產，靈活支援科研與工業客製規格，包括太赫茲與新興光子應用。',
      cap_eyebrow:'製造能力',
      cap_title:'製造與品質控制',
      cap_lead:'從晶體生長到成品晶圓——製程可控、品質可測、回應快速，圍繞「高純度、無條紋、低應力、摻雜均勻」持續交付。',
      step1:'晶體生長',
      step1d:'採用提拉法生長，精準控制成分與缺陷，獲得光學級晶體。',
      step2:'定向與切片',
      step2d:'精確 X/Y/Z/客製取向切割，保證晶圓幾何一致性。',
      step3:'研磨與拋光',
      step3d:'提供 DSP/SSP 拋光，粗糙度低、平整度可控。',
      step4:'檢測與交付',
      step4d:'計量檢測、外觀檢查與出口包裝，支援全球交付。',
      qa_title:'品質承諾',
      qa1:'來料與製程控制，保障高純度晶體生長',
      qa2:'取向、厚度與幾何尺寸驗證',
      qa3:'表面、條紋與應力/平整度檢測',
      qa4:'清洗與出口級包裝',
      qa5:'從晶棒到晶圓的批次可追溯記錄',
      qa6:'通過 ISO 9001:2015 品質體系認證，並參與鈮酸鋰相關行業標準制定',
      about_eyebrow:'關於勻晶光電',
      about_title:'面向光學未來而生',
      about_p1:'蘇州勻晶光電技術有限公司 / 江西勻晶光電技術有限公司成立於 2012 年，是專注於光學級鈮酸鋰、鉭酸鋰晶體與晶圓的研產銷一體製造商。公司以蘇州研發與創新中心與江西生產及市場服務中心協同發展，服務全球光通訊、雷射、量子技術、感測與先進光子客戶。',
      about_p2:'我們具備晶體生長、加工與檢測能力，持續提供高純度、無條紋、低應力、摻雜均勻的材料；支援標準規格與客製需求，從研發樣品到批量供貨。',
      about_pt1:'蘇州研發與創新中心 + 江西生產與市場服務中心',
      about_pt2:'高純度、無條紋、低應力、摻雜均勻的 LN/LT 材料',
      about_pt3:'從晶體生長到晶圓加工，覆蓋研發到量產',
      about_series_title:'產品系列',
      about_series_desc:'我們提供光學級鈮酸鋰與鉭酸鋰晶體及晶圓，覆蓋標準規格與客製需求，支援從研發到量產。',
      about_series_custom:'客製摻雜 LN/LT（Er/Fe/Yb/MgO 等）',
      about_series_wafer:'3–8英吋晶圓 / 客製尺寸',
      about_lead:'專注於光學級鈮酸鋰與鉭酸鋰材料的中國製造商，集研發、生產與銷售於一體，服務全球客戶。',
      wechat_qr_title:'微信',
      wechat_official_qr:'微信公眾號',
      wechat_scan_hint:'掃一掃添加微信聯絡',
      wechat_qr_note:'掃碼與勻晶光電聯絡。',
      wechat_id_label:'微信號：',
      map_label:'地圖：',
      core_materials:'核心材料',
      map_open_google:'在 Google 地圖中開啟',
      map_open_amap:'在高德地圖中開啟',
      contact_side_note:'用於詢價、樣品與技術支援聯絡。',
      spec_material:'材料',
      spec_materials:'材料',
      spec_thickness:'厚度',
      spec_surface:'表面',
      spec_key:'關鍵指標',
      spec_apps:'應用',
      spec_example:'示例',
      ds_cln:'CLN 產品單頁（點擊查看大圖）',
      ds_mgo:'MgO:CLN 產品單頁（點擊查看大圖）',
      ds_sln:'SLN 產品單頁（點擊查看大圖）',
      ds_clt:'CLT 產品單頁（點擊查看大圖）',
      ds_custom:'MgO:LT / 客製摻雜產品單頁（點擊查看大圖）',
      pill_optical_waveguide:'光學 / 波導級',
      pill_low_stress:'低應力',
      pill_custom_cut:'客製切型',
      pill_high_power:'高功率',
      pill_nonlinear:'非線性光學',
      pill_near_stoich:'近化學計量比',
      pill_low_coercive:'低矯頑場',
      pill_optical_lt:'光學級 LT',
      pill_rd_volume:'研發到量產',
      td_use_cln:'光學/波導、電光調變器、積體光子',
      td_use_mgo:'高功率雷射、SHG、非線性光學',
      td_use_sln:'高性能電光/非線性元件',
      td_use_clt:'光學/SAW/熱釋電應用',
      td_use_custom:'科研與專用元件',
      td_dope_cln:'同成分（未摻雜）',
      td_dope_mgo:'MgO（如 5 mol%）',
      td_dope_sln:'近化學計量比',
      td_dope_clt:'同成分',
      td_dope_custom:'Er / Fe / Yb / Zn / Nd ...',
      td_prod_custom:'客製摻雜 LN',
      cz_furnace:'CZ 爐體',
      cz_heater:'加熱器',
      cz_crucible_rot:'坩堝旋轉',
      cz_seed:'籽晶',
      cz_pull:'提拉',
      cz_seed_rot:'籽晶旋轉',
      cz_melt:'LiNbO₃ 熔體',
      cz_crucible:'坩堝',
      cz_boule:'生長中的晶錠',
      cz_pull_rod:'提拉桿',
      cz_title:'提拉法（CZ）晶體生長示意',
      cta_title:'需要規格或樣品？',
      cta_desc:'告訴我們您的尺寸、取向、摻雜與應用需求，我們將快速回覆。',
      cta_btn:'聯絡銷售',
      page_products_title:'晶體與晶圓',
      page_products_desc:'面向光通訊、雷射與積體光子的光學級鈮酸鋰與鉭酸鋰產品。',
      th_product:'產品',
      th_grade:'等級 / 摻雜',
      th_orient:'取向',
      th_size:'尺寸',
      th_dopant:'典型用途',
      spec_title:'典型規格（可客製）',
      spec_note:'* 以上規格可客製，歡迎聯絡我們索取詳細規格書與公差要求。',
      contact_eyebrow:'聯絡與詢價',
      contact_title:'獲取報價',
      contact_lead:'請告訴我們您的規格需求，我們將回覆報價、交期與技術支持。',
      contact_info:'聯絡資訊',
      addr_label:'地址',
      company_label:'公司',
      addr_val:'中國江西省九江市濂溪區洪壠大道503號',
      locations_title:'公司地址',
      addr_prod_label:'生產與市場服務中心',
      addr_rd_label:'研發與創新中心',
      addr_prod_val:'中國江西省九江市濂溪區洪壠大道503號',
      addr_rd_val:'中國江蘇省蘇州市高新區金沙江路265號',
      map_prod_note:'地圖：江西省九江市濂溪區洪壠大道503號（生產與市場服務中心）。',
      map_rd_note:'地圖：江蘇省蘇州市高新區金沙江路265號（研發與創新中心）。',
      phone_label:'電話 / 微信',
      email_label:'郵箱',
      social_card_wechat:'微信',
      social_card_official:'公眾號',
      social_card_x:'X',
      social_card_x_note:'Unicrystal 的 X 主頁',
      form_title:'快速詢價',
      f_name:'姓名 *',
      f_email:'郵箱 *',
      f_company:'公司',
      f_phone:'電話 / 微信',
      f_country:'國家/地區',
      f_country_ph:'例如：中國 / 美國 / 德國',
      f_city:'城市',
      f_city_ph:'例如：上海 / San Jose',
      f_product:'意向產品',
      f_qty:'數量 / 尺寸',
      f_msg:'規格與需求 *',
      f_submit:'發送詢價',
      f_verify_label:'人機驗證',
      f_verify_ph:'請輸入答案',
      f_mailto_ready:'將開啟您的郵件客戶端；如未開啟，請直接寄信至 Uni.Sales@outlook.com。',
      spam_blocked:'已被反垃圾郵件檢查攔截，請直接透過郵箱聯絡我們。',
      spam_fast:'請稍作填寫後再提交，以防自動程式發送。',
      spam_verify:'驗證答案不正確，請根據新題目重新輸入。',
      spam_fields:'請檢查姓名和郵箱格式。',
      spam_content:'內容觸發反垃圾郵件過濾，請刪除連結或推廣文字後重試。',
      spam_rate:'短時間內提交過於頻繁，請稍後再試或直接寄信。',
      f_note:'提交後將打開您的郵件客戶端（靜態網站無後端），您也可直接發郵件聯絡我們。',
      opt_cln:'光學級鈮酸鋰 (CLN)',
      opt_mgo:'摻鎂鈮酸鋰 (MgO:CLN)',
      opt_sln:'化學計量比鈮酸鋰 (SLN)',
      opt_clt:'光學級鉭酸鋰 (CLT)',
      opt_custom:'客製 / 其他',
      footer_desc:'面向光子、通訊與量子技術的光學級鈮酸鋰與鉭酸鋰晶體及晶圓生產製造商。',
      footer_products:'產品',
      footer_company:'公司',
      footer_contact:'聯絡方式',
      footer_quality:'品質認證（ISO 9001）',
      footer_tel_label:'電話/微信',
      footer_email_label:'郵箱',
      quality_eyebrow:'品質認證',
      quality_title:'品質認證（ISO 9001）',
      quality_lead:'勻晶光電的品質管理體系已通過 ISO 9001:2015 認證。',
      quality_sub:'品質管理體系認證證書（國家認監委官方備案）',
      quality_k_certno:'證書編號',
      quality_k_holder:'證書持有者',
      quality_k_standard:'標準',
      quality_k_scope:'認證範圍',
      quality_k_address:'地址',
      quality_v_holder:'江西勻晶光電技術有限公司',
      quality_v_scope:'鈮酸鋰、鉭酸鋰晶體系列產品的生產和銷售',
      quality_v_address:'註冊地址：江西省九江市經濟技術開發區長城路121號恆盛科技園<br>生產經營地址：中國江西省九江市濂溪區洪壟大道503號',
      quality_view_cnca:'查看國家認監委官方備案',
      quality_note:'證書資訊以國家認監委（CNCA）官方備案記錄為準；如需核驗，也可聯絡我們。',
      iso_view_details:'查看認證詳情',
      iso_view:'查看證書（PDF）',
      iso_title:'通過 ISO 9001:2015 認證',
      iso_desc:'我們的品質管理體系通過 ISO 9001:2015 認證，覆蓋鈮酸鋰、鉭酸鋰晶體系列產品的生產和銷售。',
      footer_export:'出口管制',
      stat4_num:'ISO 9001',
      stat4_label:'體系認證',
      export_page_title:'出口管制',
      export_page_lead:'面向國際銷售、交付與最終用途審查的合規聲明。',
      export_eyebrow:'合規聲明',
      export_title:'出口管制與合規聲明',
      export_p1:'蘇州勻晶光電技術有限公司 / 江西勻晶光電技術有限公司（Unicrystal）向全球客戶提供光學級鈮酸鋰、鉭酸鋰晶體及晶圓產品，產品用於合法的民用及商業用途。我們依據中華人民共和國適用法律法規開展國際業務，包括出口管制、海關及與制裁相關的合規要求。',
      export_p2:'根據產品規格、最終用途、最終用戶及目的地/地區的不同，相關物項或交易可能適用中國法律項下的出口許可、審批或其他監管程序。如適用，我們將在完成必要的合規審查與授權後，再安排發貨與交付。',
      export_p3:'作為盡職調查與篩查流程的一部分，我們可能要求客戶提供最終用戶/最終用途資訊、支持文件及合規聲明。若交易可能涉及被禁止或受限制的最終用途、受制裁或被拒絕交易對象，或存在其他合規風險，勻晶光電保留拒絕或暫停報價、訂單或發貨的權利。',
      export_p4:'報價中提供的交付週期僅供參考，可能因合規審查、許可/審批要求或適用法規變化而調整。如您對具體詢價涉及的合規問題有疑問，請在下單前與我們聯絡。',
      export_note_title:'提示：',
      export_note_body:'本聲明僅供一般資訊參考，不構成法律意見。具體適用要求可能因產品、目的地、最終用戶及最終用途而異。',
      export_contact_btn:'聯絡諮詢合規問題',
      export_download_btn:'下載出口管制合規承諾書（PDF）',
      wechat_qr_label:'掃碼添加微信',
      official_qr_label:'微信公眾號',
      official_qr_note:'掃碼關注獲取動態',
      wechat_label:'微信',
      footer_copy:'© 2026 蘇州勻晶光電技術有限公司 / 江西勻晶光電技術有限公司 版權所有。',
      share_wechat:'微信',
      share_wechat_title:'微信分享',
      share_wechat_note:'用微信掃碼後，點擊右上角 ··· 分享給好友或朋友圈',
      share_wechat_inapp:'點擊右上角 ··· 分享給好友或朋友圈',
      share_back:'返回',
      share_site:'分享官網',
      share_products:'分享產品中心',
      share_title:'分享勻晶光電',
      share_copy:'複製連結',
      share_copied:'連結已複製',
      share_email:'郵件分享',
      share_native:'更多分享方式',
      share_fail:'複製失敗，請手動複製連結'
    },
    ja: {
      nav_home:'ホーム',
      nav_products:'製品',
      nav_apps:'応用分野',
      nav_cap:'製造能力',
      nav_about_company:'会社概要',
      nav_about_quality:'品質認証（ISO 9001）',
      nav_about_export:'輸出管理',
      nav_about:'会社概要',
      nav_contact:'お問い合わせ / 見積り',
      hero_eyebrow:'光学グレード結晶・ウェーハ',
      hero_title:'光学グレード ニオブ酸リチウム<br><span class="accent">結晶・ウェーハ</span>',
      hero_desc:'匀晶光電（Unicrystal）は2012年に設立され、大口径電気光学結晶の育成と精密ウェーハ加工に特化しています。光通信、レーザー、量子、センシング、集積フォトニクスのお客様へ、高純度・無脈理・低応力・均一ドーピングのニオブ酸リチウム（LN）、タンタル酸リチウム（LT）および関連するドープ結晶・ウェーハ材料を世界中に提供しています。',
      hero_cta1:'製品を見る',
      hero_cta2:'見積り依頼',
      hero_badge:'光学グレード · カスタム対応',
      stat1_num:'3–8"',
      stat1_label:'ウェーハサイズ範囲',
      stat2_num:'CLN / SLN',
      stat2_label:'MgO / カスタムドーピング',
      stat3_num:'2012',
      stat3_label:'設立年',
      prod_eyebrow:'製品ラインナップ',
      prod_title:'結晶・ウェーハ',
      prod_lead:'光学グレードのニオブ酸リチウム／タンタル酸リチウム材料を幅広く提供。配向・ドーピング・寸法を研究開発から量産までカスタマイズ可能です。',
      p1_name:'光学グレード LN (CLN)',
      p1_desc:'高均一性のコングルエント組成ニオブ酸リチウム。EO変調器、導波路、音響光学デバイスに最適。',
      p2_name:'MgOドープ LN (MgO:CLN)',
      p2_desc:'耐フォトリフラクション性に優れ、高出力レーザーや非線形光学用途に最適。',
      p3_name:'化学量論比 LN (SLN)',
      p3_desc:'化学量論比に近い組成で欠陥密度が低く、高性能EO・非線形デバイスに適合。',
      p4_name:'光学グレード LT (CLT)',
      p4_desc:'優れた電気光学・圧電特性により、通信・SAWデバイスに対応。',
      p5_name:'カスタムドープ結晶',
      p5_desc:'Er / Fe / Yb などのドープLN結晶をお客様仕様に合わせて提供。',
      learn_more:'詳細を見る →',
      apps_eyebrow:'応用分野',
      apps_title:'材料が活躍する領域',
      apps_lead:'LN/LT材料は、通信、レーザー、センシング、次世代量子フォトニクスを支えます。',
      app1:'光通信・変調器',
      app1d:'電気光学変調器、光通信、集積フォトニクス。',
      app2:'レーザー・非線形光学',
      app2d:'周波数変換、SHG/OPO、高出力レーザー・非線形システム。',
      app3:'量子技術',
      app3d:'量子フォトニクス、単一光子源、研究用材料。',
      app4:'SAWデバイス',
      app4d:'SAWフィルタ・RFデバイス向け高品質LT/LN基板。',
      app5:'集積フォトニクス / TFLN',
      app5d:'次世代フォトニックチップ向け薄膜・導波路基板。',
      app6:'研究開発・カスタム案件',
      app6d:'試作から量産まで、テラヘルツや新興フォトニクスを含む柔軟な仕様に対応。',
      cap_eyebrow:'製造能力',
      cap_title:'製造・品質管理',
      cap_lead:'結晶育成から完成ウェーハまで。高純度・無ストリエーション・低ストレス・均一ドーピングを軸に、管理された工程と測定可能な品質を提供します。',
      step1:'結晶育成',
      step1d:'チョクラルスキー法により組成と欠陥を精密制御し、光学グレードのインゴットを育成。',
      step2:'配向・スライス',
      step2d:'X/Y/Z/カスタム配向の高精度切断・スライスで安定したウェーハ形状を実現。',
      step3:'ラッピング・研磨',
      step3d:'DSP/SSP研磨により低粗さ・高平坦度を実現。',
      step4:'検査・出荷',
      step4d:'計測・外観検査・保護梱包で世界各地へ出荷。',
      qa_title:'品質への取り組み',
      qa1:'高純度結晶育成のための受入・工程管理',
      qa2:'配向・厚み・形状の検証',
      qa3:'表面・ストリエーション・応力/平坦度検査',
      qa4:'洗浄および輸出対応梱包',
      qa5:'インゴットからウェーハまでのトレーサブルなロット記録',
      qa6:'ISO 9001:2015認証取得。LN/LT関連の業界規格策定にも参画',
      about_eyebrow:'Unicrystalについて',
      about_title:'光の未来をつくる',
      about_p1:'2012年設立。蘇州匀晶光電技術有限公司および江西匀晶光電技術有限公司は、光学グレードのニオブ酸リチウム／タンタル酸リチウム結晶・ウェーハを研究開発・製造する企業です。蘇州の研究開発・イノベーションセンターと江西の生産・マーケットサービスセンターにより、光通信、レーザー、量子技術、センシング、先端フォトニクス分野の世界のお客様に貢献しています。',
      about_p2:'社内で結晶育成・加工・検査を一貫して行い、高純度・低ストリエーション・低ストレス・均一ドーピングの材料を提供します。研究用サンプルから量産まで、標準仕様・カスタム仕様に対応します。',
      about_pt1:'蘇州R&D・イノベーションセンター + 江西生産・マーケットサービスセンター',
      about_pt2:'高純度・低ストリエーション・低ストレス・均一ドーピングのLN/LT材料',
      about_pt3:'結晶育成からウェーハ加工まで一貫対応（R&D〜量産）',
      about_series_title:'製品シリーズ',
      about_series_desc:'光学グレードのLN/LT結晶・ウェーハを、標準仕様およびカスタム仕様で提供します。',
      about_series_custom:'カスタムドープ LN/LT（Er/Fe/Yb/MgO など）',
      about_series_wafer:'3–8インチウェーハ / カスタムサイズ',
      about_lead:'中国を拠点に、光学グレードLN/LT材料の研究開発・製造・販売を一体で行うメーカーです。',
      wechat_qr_title:'WeChat',
      wechat_official_qr:'WeChat公式アカウント',
      wechat_scan_hint:'WeChatで連絡するにはスキャン',
      wechat_qr_note:'スキャンしてUnicrystalとつながる。',
      wechat_id_label:'WeChat ID：',
      map_label:'地図：',
      map_open_google:'Googleマップで開く',
      core_materials:'主要材料',
      map_open_amap:'Amapで開く',
      contact_side_note:'見積り、サンプル、技術サポートのご相談はこちら。',
      spec_material:'材料',
      spec_materials:'材料',
      spec_thickness:'厚み',
      spec_surface:'表面',
      spec_key:'主な仕様',
      spec_apps:'用途',
      spec_example:'例',
      ds_cln:'CLN製品データシート（クリックで拡大）',
      ds_mgo:'MgO:CLN製品データシート（クリックで拡大）',
      ds_sln:'SLN製品データシート（クリックで拡大）',
      ds_clt:'CLT製品データシート（クリックで拡大）',
      ds_custom:'MgO:LT / カスタムドープ製品データシート（クリックで拡大）',
      pill_optical_waveguide:'光学 / 導波路',
      pill_low_stress:'低ストレス',
      pill_custom_cut:'カスタムカット',
      pill_high_power:'高出力',
      pill_nonlinear:'非線形光学',
      pill_near_stoich:'化学量論比近傍',
      pill_low_coercive:'低抗電界',
      pill_optical_lt:'光学LT',
      pill_rd_volume:'R&D〜量産',
      td_use_cln:'光学/導波路、EO変調器、集積フォトニクス',
      td_use_mgo:'高出力レーザー、SHG、非線形光学',
      td_use_sln:'高性能EO/非線形デバイス',
      td_use_clt:'光学/SAW/焦電用途',
      td_use_custom:'研究・特殊デバイス',
      td_dope_cln:'コングルエント（無ドープ）',
      td_dope_mgo:'MgO（例：5 mol%）',
      td_dope_sln:'化学量論比近傍',
      td_dope_clt:'コングルエント',
      td_dope_custom:'Er / Fe / Yb / Zn / Nd ...',
      td_prod_custom:'カスタムドープLN',
      cz_furnace:'CZ炉',
      cz_heater:'ヒーター',
      cz_crucible_rot:'るつぼ回転',
      cz_seed:'種結晶',
      cz_pull:'引上げ',
      cz_seed_rot:'種結晶回転',
      cz_melt:'LiNbO₃ 融液',
      cz_crucible:'るつぼ',
      cz_boule:'成長中のブール',
      cz_pull_rod:'引上げロッド',
      cz_title:'チョクラルスキー（CZ）結晶成長',
      cta_title:'カスタムLN/LT仕様が必要ですか？',
      cta_desc:'材料、サイズ、配向、数量をご連絡ください。技術的なお見積りを迅速にご案内します。',
      cta_btn:'営業に連絡',
      page_products_title:'結晶・ウェーハ',
      page_products_desc:'通信、レーザー、集積フォトニクス向けの光学グレードLN/LT製品。',
      th_product:'製品',
      th_grade:'グレード / ドーピング',
      th_orient:'配向',
      th_size:'サイズ',
      th_dopant:'主な用途',
      spec_title:'代表仕様（カスタマイズ可能）',
      spec_note:'※ 仕様はカスタマイズ可能です。詳細なデータシートや公差要件はお問い合わせください。',
      contact_eyebrow:'お問い合わせ・見積り',
      contact_title:'お見積り依頼',
      contact_lead:'仕様をご記入ください。価格・納期・技術サポートをご案内します。',
      contact_info:'連絡先情報',
      addr_label:'住所',
      company_label:'会社名',
      addr_val:'中国 江西省九江市濂渓区洪壠大道503号',
      locations_title:'拠点',
      addr_prod_label:'生産・マーケットサービスセンター',
      addr_rd_label:'研究開発・イノベーションセンター',
      addr_prod_val:'中国 江西省九江市濂渓区洪壠大道503号',
      addr_rd_val:'中国 江蘇省蘇州市高新区金沙江路265号',
      map_prod_note:'地図：中国江西省九江市濂渓区洪壠大道503号（生産・マーケットサービスセンター）。',
      map_rd_note:'地図：中国江蘇省蘇州市高新区金沙江路265号（研究開発・イノベーションセンター）。',
      phone_label:'電話 / 微信',
      email_label:'メール',
      social_card_wechat:'WeChat',
      social_card_official:'公式',
      social_card_x:'X',
      social_card_x_note:'Unicrystal の X アカウント',
      form_title:'見積り依頼（RFQ）',
      f_name:'お名前 *',
      f_email:'メールアドレス *',
      f_company:'会社名',
      f_phone:'電話 / 微信',
      f_country:'国・地域',
      f_country_ph:'例：中国 / USA / Germany',
      f_city:'都市',
      f_city_ph:'例：上海 / San Jose',
      f_product:'対象製品',
      f_qty:'数量 / サイズ',
      f_msg:'仕様・メッセージ *',
      f_submit:'問い合わせを送信',
      f_verify_label:'人間確認',
      f_verify_ph:'答えを入力',
      f_mailto_ready:'メールクライアントが起動します。起動しない場合は Uni.Sales@outlook.com へ直接ご連絡ください。',
      spam_blocked:'スパム対策チェックにより送信がブロックされました。直接メールでお問い合わせください。',
      spam_fast:'入力完了まで少しお待ちください。',
      spam_verify:'確認の答えが正しくありません。新しい問題に答えてください。',
      spam_fields:'お名前とメールアドレスをご確認ください。',
      spam_content:'スパムフィルターに該当する内容が含まれています。リンクや宣伝文を削除してください。',
      spam_rate:'短時間の送信が多すぎます。しばらくしてから、または直接メールでお問い合わせください。',
      f_note:'このフォームはメールクライアントを起動します（バックエンド不要）。直接メールでのお問い合わせも可能です。',
      opt_cln:'光学グレード LN (CLN)',
      opt_mgo:'MgOドープ LN',
      opt_sln:'化学量論比 LN (SLN)',
      opt_clt:'光学グレード LT (CLT)',
      opt_custom:'カスタム / その他',
      footer_desc:'フォトニクス・通信・量子技術向けの光学グレードLN/LT結晶・ウェーハメーカー。',
      footer_products:'製品',
      footer_company:'会社情報',
      footer_contact:'連絡先',
      footer_quality:'品質認証（ISO 9001）',
      footer_tel_label:'電話/微信',
      footer_email_label:'メール',
      quality_eyebrow:'品質',
      quality_title:'品質認証（ISO 9001）',
      quality_lead:'Unicrystalの品質マネジメントシステムは ISO 9001:2015 の認証を取得しています。',
      quality_sub:'品質マネジメントシステム認証（CNCA公式記録）',
      quality_k_certno:'証明書番号',
      quality_k_holder:'証明書保有者',
      quality_k_standard:'規格',
      quality_k_scope:'認証範囲',
      quality_k_address:'住所',
      quality_v_holder:'江西匀晶光電技術有限公司（Jiangxi Unicrystal Technology Co., Ltd.）',
      quality_v_scope:'ニオブ酸リチウム／タンタル酸リチウム結晶シリーズ製品の製造および販売',
      quality_v_address:'登録住所：中国 江西省九江市経済開発区長城路121号 恒盛科技園<br>生産・営業住所：中国 江西省九江市濂渓区洪壠大道503号',
      quality_view_cnca:'CNCA公式記録を見る',
      quality_note:'証明書情報はCNCA公式認証記録に基づきます。確認が必要な場合はお問い合わせください。',
      iso_view_details:'認証詳細を見る',
      iso_view:'証明書（PDF）を見る',
      iso_title:'ISO 9001:2015 認証取得',
      iso_desc:'当社の品質マネジメントシステムはISO 9001:2015認証を取得しており、ニオブ酸リチウム／タンタル酸リチウム結晶シリーズ製品の製造・販売を対象としています。',
      footer_export:'輸出管理',
      stat4_num:'ISO 9001',
      stat4_label:'認証取得',
      export_page_title:'輸出管理',
      export_page_lead:'国際販売・納入・最終用途審査に関するコンプライアンス声明。',
      export_eyebrow:'コンプライアンス',
      export_title:'輸出管理およびコンプライアンス声明',
      export_p1:'Unicrystal（蘇州匀晶光電技術有限公司／江西匀晶光電技術有限公司）は、合法的な民生・商業用途向けに光学グレードのニオブ酸リチウム／タンタル酸リチウム結晶・ウェーハを提供しています。当社は、中華人民共和国の適用法令（輸出管理、税関、制裁関連コンプライアンス要件を含む）に従って国際取引を行います。',
      export_p2:'製品仕様、最終用途、最終需要者、仕向地により、対象品目または取引が中国法上の輸出許可・承認その他の規制手続の対象となる場合があります。必要な場合、当社は所要の審査・許認可が完了した後に出荷・納入手続きを進めます。',
      export_p3:'デューデリジェンスおよびスクリーニングの一環として、最終用途・最終需要者情報、関連書類、コンプライアンス宣言書の提出をお願いする場合があります。禁止・制限された最終用途、制裁対象者・取引拒否先、その他コンプライアンス上のリスクが懸念される場合、当社は見積り・受注・出荷を拒否または保留する権利を有します。',
      export_p4:'見積りに記載する納期は目安であり、コンプライアンス審査、許認可要件、適用法令の変更等により調整される場合があります。個別案件のコンプライアンスに関するご質問は、ご注文前にお問い合わせください。',
      export_note_title:'注記：',
      export_note_body:'本声明は一般的な情報提供を目的とするものであり、法的助言を構成するものではありません。適用要件は製品、仕向地、最終需要者、最終用途により異なる場合があります。',
      export_contact_btn:'コンプライアンスに関するお問い合わせ',
      export_download_btn:'輸出管理コンプライアンス誓約書をダウンロード（PDF）',
      wechat_qr_label:'WeChat QRコードをスキャン',
      official_qr_label:'WeChat公式アカウント',
      official_qr_note:'スキャンして最新情報を確認',
      wechat_label:'WeChat',
      footer_copy:'© 2026 蘇州匀晶光電技術有限公司 / 江西匀晶光電技術有限公司 無断転載を禁じます。',
      share_wechat:'WeChat',
      share_wechat_title:'WeChat で共有',
      share_wechat_note:'WeChat で読み取り、右上の ··· から友だちやタイムラインへ共有してください',
      share_wechat_inapp:'右上の ··· をタップして友だちやタイムラインへ共有してください',
      share_back:'戻る',
      share_site:'公式サイトを共有',
      share_products:'製品センターを共有',
      share_title:'Unicrystal を共有',
      share_copy:'リンクをコピー',
      share_copied:'リンクをコピーしました',
      share_email:'メールで共有',
      share_native:'その他の共有方法',
      share_fail:'コピーできませんでした。リンクを手動でコピーしてください'
    },
    ko: {
      nav_home:'홈',
      nav_products:'제품',
      nav_apps:'응용 분야',
      nav_cap:'제조 역량',
      nav_about_company:'회사 소개',
      nav_about_quality:'품질 인증 (ISO 9001)',
      nav_about_export:'수출통제',
      nav_about:'회사 소개',
      nav_contact:'문의 / 견적',
      hero_eyebrow:'광학급 결정 · 웨이퍼',
      hero_title:'광학급 리튬 니오베이트<br><span class="accent">결정 & 웨이퍼</span>',
      hero_desc:'Unicrystal(匀晶光电)은 2012년에 설립되어 대구경 전기광학 결정 성장과 정밀 웨이퍼 가공에 특화되어 있습니다. 광통신, 레이저, 양자, 센싱, 집적 포토닉스 고객에게 고순도·스트리에이션 없는·저응력·균일 도핑의 리튬 나이오베이트(LN), 리튬 탄탈레이트(LT) 및 관련 도핑 결정·웨이퍼 재료를 전 세계로 공급합니다.',
      hero_cta1:'제품 보기',
      hero_cta2:'견적 요청',
      hero_badge:'광학급 · 맞춤형',
      stat1_num:'3–8"',
      stat1_label:'웨이퍼 크기 범위',
      stat2_num:'CLN / SLN',
      stat2_label:'MgO / 맞춤 도핑',
      stat3_num:'2012',
      stat3_label:'설립 연도',
      prod_eyebrow:'제품 포트폴리오',
      prod_title:'결정 & 웨이퍼',
      prod_lead:'광학급 리튬 니오베이트 및 리튬 탄탈레이트 소재 전 라인을 제공합니다. 방향, 도핑, 치수를 연구부터 양산까지 맞춤 지원합니다.',
      p1_name:'광학급 LN (CLN)',
      p1_desc:'고균일성 congruent 리튬 니오베이트로 EO 변조기, 도파로 및 음향광학 소자에 적합합니다.',
      p2_name:'MgO 도핑 LN (MgO:CLN)',
      p2_desc:'우수한 내광굴절 특성으로 고출력 레이저 및 비선형 광학에 적합합니다.',
      p3_name:'화학양론비 LN (SLN)',
      p3_desc:'거의 화학양론비 조성으로 결함 밀도가 낮아 고성능 EO/비선형 소자에 적합합니다.',
      p4_name:'광학급 LT (CLT)',
      p4_desc:'우수한 전기광학·압전 특성으로 통신 및 SAW 소자에 적합합니다.',
      p5_name:'맞춤 도핑 결정',
      p5_desc:'Er / Fe / Yb 등 다양한 도핑 LN 결정을 요구 사양에 맞게 제공합니다.',
      learn_more:'자세히 보기 →',
      apps_eyebrow:'응용 분야',
      apps_title:'우리 소재가 사용되는 곳',
      apps_lead:'LN/LT 소재는 통신, 레이저, 센싱, 차세대 양자 포토닉스를 지원합니다.',
      app1:'광통신 및 변조기',
      app1d:'전기광학 변조기, 광통신, 집적 포토닉스.',
      app2:'레이저 및 비선형 광학',
      app2d:'주파수 변환, SHG/OPO, 고출력 레이저 및 비선형 시스템.',
      app3:'양자 기술',
      app3d:'양자 포토닉스, 단일 광자원, 연구용 소재.',
      app4:'SAW 소자',
      app4d:'SAW 필터 및 RF 소자용 고품질 LT/LN 기판.',
      app5:'집적 포토닉스 / TFLN',
      app5d:'차세대 포토닉 칩을 위한 박막 및 도파로 기판.',
      app6:'R&D 및 맞춤 프로젝트',
      app6d:'시제품부터 양산까지, 테라헤르츠 및 신흥 포토닉스를 포함한 유연한 사양 지원.',
      cap_eyebrow:'제조 역량',
      cap_title:'제조 및 품질',
      cap_lead:'결정 성장부터 완성 웨이퍼까지 — 고순도, 무스트리에이션, 저응력, 균일 도핑을 기반으로 공정을 제어하고 품질을 보장합니다.',
      step1:'결정 성장',
      step1d:'Czochralski 성장으로 조성과 결함을 정밀 제어하여 광학급 잉곳을 생산합니다.',
      step2:'방향 설정 및 슬라이싱',
      step2d:'정확한 X/Y/Z/맞춤 절단과 슬라이싱으로 일관된 웨이퍼 형상을 확보합니다.',
      step3:'래핑 및 연마',
      step3d:'DSP/SSP 연마로 낮은 거칠기와 엄격한 평탄도를 구현합니다.',
      step4:'검사 및 출하',
      step4d:'계측, 외관 검사, 보호 포장으로 전 세계에 공급합니다.',
      qa_title:'품질 약속',
      qa1:'고순도 결정 성장을 위한 입고 및 공정 관리',
      qa2:'방향, 두께, 형상 검증',
      qa3:'표면, 스트리에이션, 응력/평탄도 검사',
      qa4:'세정 및 수출용 포장',
      qa5:'잉곳부터 웨이퍼까지 추적 가능한 배치 기록',
      qa6:'ISO 9001:2015 인증, LN/LT 산업 표준 제정 참여',
      about_eyebrow:'Unicrystal 소개',
      about_title:'광학의 미래를 위해',
      about_p1:'2012년에 설립된 쑤저우 Unicrystal Technology Co., Ltd.와 장시 Unicrystal Technology Co., Ltd.는 광학급 리튬 니오베이트 및 리튬 탄탈레이트 결정·웨이퍼를 연구·제조하는 기업입니다. 쑤저우 R&D 센터와 장시 생산·시장 서비스 거점을 기반으로 광통신, 레이저, 양자 기술, 센싱, 첨단 포토닉스 분야의 글로벌 고객을 지원합니다.',
      about_p2:'자체 결정 성장, 가공, 검사 역량을 통해 고순도·저스트리에이션·저응력·균일 도핑 소재를 제공합니다. 연구용 샘플부터 양산까지 표준 및 맞춤 사양을 지원합니다.',
      about_pt1:'쑤저우 R&D·혁신 센터 + 장시 생산·시장 서비스 센터',
      about_pt2:'고순도·저스트리에이션·저응력·균일 도핑 LN/LT 소재',
      about_pt3:'결정 성장부터 웨이퍼 가공까지, R&D부터 양산까지 일괄 대응',
      about_series_title:'제품 시리즈',
      about_series_desc:'광학급 LN/LT 결정 및 웨이퍼를 표준/맞춤 사양으로 연구 및 양산용으로 공급합니다.',
      about_series_custom:'맞춤 도핑 LN/LT (Er/Fe/Yb/MgO 등)',
      about_series_wafer:'3–8" 웨이퍼 / 맞춤 크기',
      about_lead:'광학급 LN/LT 소재의 연구개발·생산·판매를 통합한 중국 기반 제조사입니다.',
      wechat_qr_title:'WeChat',
      wechat_official_qr:'WeChat 공식 계정',
      wechat_scan_hint:'WeChat으로 연락하려면 스캔하세요',
      wechat_qr_note:'스캔하여 Unicrystal과 연결하세요.',
      wechat_id_label:'WeChat ID:',
      map_label:'지도:',
      map_open_google:'Google 지도에서 열기',
      core_materials:'핵심 소재',
      map_open_amap:'Amap에서 열기',
      contact_side_note:'RFQ, 샘플 및 기술 지원 문의를 환영합니다.',
      spec_material:'소재',
      spec_materials:'소재',
      spec_thickness:'두께',
      spec_surface:'표면',
      spec_key:'주요 사양',
      spec_apps:'응용',
      spec_example:'예시',
      ds_cln:'CLN 제품 데이터시트 (클릭하여 크게 보기)',
      ds_mgo:'MgO:CLN 제품 데이터시트 (클릭하여 크게 보기)',
      ds_sln:'SLN 제품 데이터시트 (클릭하여 크게 보기)',
      ds_clt:'CLT 제품 데이터시트 (클릭하여 크게 보기)',
      ds_custom:'MgO:LT / 맞춤 도핑 제품 데이터시트 (클릭하여 크게 보기)',
      pill_optical_waveguide:'광학 / 도파로',
      pill_low_stress:'저응력',
      pill_custom_cut:'맞춤 절단',
      pill_high_power:'고출력',
      pill_nonlinear:'비선형 광학',
      pill_near_stoich:'근화학양론비',
      pill_low_coercive:'낮은 항전계',
      pill_optical_lt:'광학 LT',
      pill_rd_volume:'R&D~양산',
      td_use_cln:'광학/도파로, EO 변조기, 집적 포토닉스',
      td_use_mgo:'고출력 레이저, SHG, 비선형 광학',
      td_use_sln:'고성능 EO/비선형 소자',
      td_use_clt:'광학/SAW/초전 응용',
      td_use_custom:'연구 및 특수 소자',
      td_dope_cln:'Congruent (무도핑)',
      td_dope_mgo:'MgO (예: 5 mol%)',
      td_dope_sln:'근화학양론비',
      td_dope_clt:'Congruent',
      td_dope_custom:'Er / Fe / Yb / Zn / Nd ...',
      td_prod_custom:'맞춤 도핑 LN',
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
      cta_title:'맞춤 LN/LT 사양이 필요하신가요?',
      cta_desc:'소재, 크기, 방향, 수량 요구사항을 보내주세요. 빠르게 기술 견적을 드리겠습니다.',
      cta_btn:'영업 문의',
      page_products_title:'결정 & 웨이퍼',
      page_products_desc:'통신, 레이저, 집적 포토닉스를 위한 광학급 LN/LT 제품.',
      th_product:'제품',
      th_grade:'등급 / 도핑',
      th_orient:'방향',
      th_size:'크기',
      th_dopant:'주요 용도',
      spec_title:'대표 사양 (맞춤 가능)',
      spec_note:'* 사양은 맞춤 가능합니다. 상세 데이터시트 및 공차 요구사항은 문의해 주세요.',
      contact_eyebrow:'문의 / 견적',
      contact_title:'견적 요청',
      contact_lead:'사양을 알려주시면 가격, 리드타임, 기술 지원을 안내해 드립니다.',
      contact_info:'연락처 정보',
      addr_label:'주소',
      company_label:'회사명',
      addr_val:'중국 장시성 주장시 롄시구 홍롱대로 503호',
      locations_title:'위치',
      addr_prod_label:'생산 · 시장 서비스 센터',
      addr_rd_label:'R&D·혁신 센터',
      addr_prod_val:'중국 장시성 주장시 롄시구 홍롱대로 503호',
      addr_rd_val:'중국 장쑤성 쑤저우시 고신구 진사장로 265호',
      map_prod_note:'지도: 중국 장시성 주장시 롄시구 홍롱대로 503호 (생산·시장 서비스 센터).',
      map_rd_note:'지도: 중국 장쑤성 쑤저우시 고신구 진사장로 265호 (R&D·혁신 센터).',
      phone_label:'전화 / WeChat',
      email_label:'이메일',
      social_card_wechat:'WeChat',
      social_card_official:'공식',
      social_card_x:'X',
      social_card_x_note:'Unicrystal X 계정',
      form_title:'견적 요청서(RFQ)',
      f_name:'이름 *',
      f_email:'이메일 *',
      f_company:'회사명',
      f_phone:'전화 / WeChat',
      f_country:'국가/지역',
      f_country_ph:'예: China / USA / Germany',
      f_city:'도시',
      f_city_ph:'예: Shanghai / San Jose',
      f_product:'관심 제품',
      f_qty:'수량 / 크기',
      f_msg:'사양 / 메시지 *',
      f_submit:'문의 보내기',
      f_verify_label:'사람 확인',
      f_verify_ph:'답변 입력',
      f_mailto_ready:'이메일 클라이언트가 열립니다. 열리지 않으면 Uni.Sales@outlook.com 으로 직접 보내주세요.',
      spam_blocked:'스팸 방지 검사로 차단되었습니다. 이메일로 직접 문의해 주세요.',
      spam_fast:'입력을 완료한 뒤 잠시 후 제출해 주세요.',
      spam_verify:'확인 답변이 틀렸습니다. 새 문제에 다시 답해 주세요.',
      spam_fields:'이름과 이메일 주소를 확인해 주세요.',
      spam_content:'스팸 필터에 걸리는 내용이 포함되어 있습니다. 링크나 홍보 문구를 제거해 주세요.',
      spam_rate:'짧은 시간에 너무 많이 제출했습니다. 나중에 다시 시도하거나 이메일로 문의해 주세요.',
      f_note:'이 양식은 이메일 클라이언트를 엽니다(백엔드 없음). 직접 이메일로 문의하셔도 됩니다.',
      opt_cln:'광학급 LN (CLN)',
      opt_mgo:'MgO 도핑 LN',
      opt_sln:'화학양론비 LN (SLN)',
      opt_clt:'광학급 LT (CLT)',
      opt_custom:'맞춤 / 기타',
      footer_desc:'포토닉스, 통신, 양자 기술을 위한 광학급 LN/LT 결정 및 웨이퍼 제조사.',
      footer_products:'제품',
      footer_company:'회사',
      footer_contact:'연락처',
      footer_quality:'품질 인증 (ISO 9001)',
      footer_tel_label:'전화/WeChat',
      footer_email_label:'이메일',
      quality_eyebrow:'품질',
      quality_title:'품질 인증 (ISO 9001)',
      quality_lead:'Unicrystal의 품질경영시스템은 ISO 9001:2015 인증을 받았습니다.',
      quality_sub:'품질경영시스템 인증서 (CNCA 공식 기록)',
      quality_k_certno:'인증서 번호',
      quality_k_holder:'인증서 보유자',
      quality_k_standard:'표준',
      quality_k_scope:'인증 범위',
      quality_k_address:'주소',
      quality_v_holder:'장시 Unicrystal Technology Co., Ltd.',
      quality_v_scope:'리튬 니오베이트 및 리튬 탄탈레이트 결정 시리즈 제품의 생산 및 판매',
      quality_v_address:'등록 주소: 중국 장시성 주장시 경제개발구 창청로 121호 헝성과기원 내<br>생산·영업 주소: 중국 장시성 주장시 롄시구 홍롱대로 503호',
      quality_view_cnca:'CNCA 공식 기록 보기',
      quality_note:'인증서 정보는 CNCA 공식 인증 기록을 기준으로 합니다. 확인이 필요하시면 문의해 주세요.',
      iso_view_details:'인증 상세 보기',
      iso_view:'인증서(PDF) 보기',
      iso_title:'ISO 9001:2015 인증',
      iso_desc:'당사의 품질경영시스템은 ISO 9001:2015 인증을 받았으며, 리튬 니오베이트 및 리튬 탄탈레이트 결정 시리즈 제품의 생산·판매를 포함합니다.',
      footer_export:'수출통제',
      stat4_num:'ISO 9001',
      stat4_label:'인증 시스템',
      export_page_title:'수출통제',
      export_page_lead:'국제 판매, 납품 및 최종용도 심사를 위한 컴플라이언스 성명.',
      export_eyebrow:'컴플라이언스',
      export_title:'수출통제 및 컴플라이언스 성명',
      export_p1:'Unicrystal(쑤저우 Unicrystal Technology Co., Ltd. / 장시 Unicrystal Technology Co., Ltd.)은 합법적인 민수·상업용 용도를 위한 광학급 리튬 니오베이트 및 리튬 탄탈레이트 결정·웨이퍼를 공급합니다. 당사는 중화인민공화국의 관련 법령 및 규정(수출통제, 세관, 제재 관련 컴플라이언스 요구사항 포함)에 따라 국제 업무를 수행합니다.',
      export_p2:'제품 사양, 최종용도, 최종사용자 및 목적지에 따라 해당 품목 또는 거래가 중국 법률상 수출 허가, 승인 또는 기타 규제 절차의 적용을 받을 수 있습니다. 필요한 경우, 당사는 필요한 심사 및 승인이 완료된 후에만 선적 및 납품을 진행합니다.',
      export_p3:'실사 및 스크리닝 절차의 일환으로 최종사용자/최종용도 정보, 증빙 서류 및 컴플라이언스 확인서를 요청할 수 있습니다. 거래가 금지·제한된 최종용도, 제재 대상 또는 거래 거부 대상과 관련되거나 기타 컴플라이언스 위험이 있는 경우, Unicrystal은 견적, 주문 또는 선적을 거절하거나 중단할 권리를 보유합니다.',
      export_p4:'견적서에 기재된 납기는 참고용이며, 컴플라이언스 검토, 허가/승인 요건 또는 관련 법규 변경에 따라 조정될 수 있습니다. 특정 문의의 컴플라이언스 관련 사항은 주문 전에 당사에 문의해 주시기 바랍니다.',
      export_note_title:'안내:',
      export_note_body:'본 성명은 일반 정보 제공 목적이며 법률 자문을 구성하지 않습니다. 적용 요건은 제품, 목적지, 최종사용자 및 최종용도에 따라 달라질 수 있습니다.',
      export_contact_btn:'컴플라이언스 문의하기',
      export_download_btn:'수출통제 컴플라이언스 확약서 다운로드 (PDF)',
      wechat_qr_label:'WeChat QR 코드 스캔',
      official_qr_label:'WeChat 공식 계정',
      official_qr_note:'스캔하여 소식 받기',
      wechat_label:'WeChat',
      footer_copy:'© 2026 쑤저우 Unicrystal Technology Co., Ltd. / 장시 Unicrystal Technology Co., Ltd. All rights reserved.',
      share_wechat:'WeChat',
      share_wechat_title:'WeChat로 공유',
      share_wechat_note:'WeChat으로 스캔한 뒤 오른쪽 상단 ··· 에서 친구 또는 모멘트로 공유하세요',
      share_wechat_inapp:'오른쪽 상단 ··· 을 눌러 친구 또는 모멘트로 공유하세요',
      share_back:'뒤로',
      share_site:'공식 사이트 공유',
      share_products:'제품 센터 공유',
      share_title:'Unicrystal 공유',
      share_copy:'링크 복사',
      share_copied:'링크가 복사되었습니다',
      share_email:'이메일로 공유',
      share_native:'더 많은 공유 방법',
      share_fail:'복사 실패 — 링크를 직접 복사해 주세요'
    }
  };

  const supported = Object.keys(dict);
  function normalizeLang(v){
    const x = (v || '').toLowerCase();
    if(x === 'zh-tw' || x === 'zh_hant' || x === 'zh-hant' || x.startsWith('zh-tw') || x.startsWith('zh-hant')) return 'zh-TW';
    if(x === 'zh' || x === 'zh-cn' || x.startsWith('zh')) return 'zh';
    if(x === 'ja' || x.startsWith('ja')) return 'ja';
    if(x === 'ko' || x.startsWith('ko')) return 'ko';
    if(x === 'en' || x.startsWith('en')) return 'en';
    return '';
  }
  function getLang(){
    const url = new URL(location.href);
    const q = normalizeLang(url.searchParams.get('lang') || '');
    if(q && supported.includes(q)) { localStorage.setItem('uc_lang', q); return q; }
    const saved = normalizeLang(localStorage.getItem('uc_lang') || '');
    if(saved && supported.includes(saved)) return saved;
    const nav = normalizeLang(navigator.language || 'en');
    if(nav && supported.includes(nav)) return nav;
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
    const langMap = {zh:'zh-CN', 'zh-TW':'zh-Hant', ja:'ja', ko:'ko', en:'en'};
    document.documentElement.lang = langMap[lang] || 'en';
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
    // map switch: zh (Simplified) -> AMap, others (incl. zh-TW) -> Google Maps
    const isZh = (lang === 'zh');
    document.querySelectorAll('[data-map="amap"]').forEach(el=>{ el.style.display = isZh ? '' : 'none'; });
    document.querySelectorAll('[data-map="google"]').forEach(el=>{ el.style.display = isZh ? 'none' : ''; });
    document.querySelectorAll('[data-map-note="amap"]').forEach(el=>{ el.style.display = isZh ? '' : 'none'; });
    document.querySelectorAll('[data-map-note="google"]').forEach(el=>{ el.style.display = isZh ? 'none' : ''; });
    // language-specific company names
    document.querySelectorAll('[data-lang-only]').forEach(el=>{
      const only = (el.getAttribute('data-lang-only')||'').split(/\s+/).filter(Boolean);
      el.style.display = only.includes(lang) ? '' : 'none';
    });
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
      const status = document.getElementById('formStatus');
      const qEl = document.getElementById('humanQuestion');
      const hp = form.querySelector('#website');
      const answerEl = form.querySelector('#humanAnswer');
      let verifyAnswer = 8;
      const newChallenge = ()=>{
        const a = 1 + Math.floor(Math.random()*9);
        const b = 1 + Math.floor(Math.random()*9);
        verifyAnswer = a + b;
        if(qEl) qEl.textContent = a + ' + ' + b + ' = ?';
        if(answerEl) answerEl.value = '';
      };
      newChallenge();
      form.dataset.readyAt = String(Date.now());

      const showStatus = (key, isError)=>{
        if(!status) return;
        status.textContent = t(key) || key;
        status.classList.toggle('is-error', !!isError);
        status.classList.toggle('is-ok', !isError);
      };

      form.addEventListener('submit', function(e){
        e.preventDefault();
        const fd = new FormData(form);
        const name = (fd.get('name')||'').toString().trim();
        const email = (fd.get('email')||'').toString().trim();
        const company = (fd.get('company')||'').toString().trim();
        const phone = (fd.get('phone')||'').toString().trim();
        const country = (fd.get('country')||'').toString().trim();
        const city = (fd.get('city')||'').toString().trim();
        const product = (fd.get('product')||'').toString().trim();
        const qty = (fd.get('qty')||fd.get('quantity')||'').toString().trim();
        const msg = (fd.get('message')||'').toString().trim();
        const human = parseInt((fd.get('humanAnswer')||'').toString().trim(), 10);

        // 1) Honeypot: hidden field should stay empty for real users
        if(hp && hp.value.trim() !== ''){
          showStatus('spam_blocked', true);
          return;
        }
        // 2) Minimum fill time (bots submit instantly)
        if(Date.now() - Number(form.dataset.readyAt || Date.now()) < 3000){
          showStatus('spam_fast', true);
          return;
        }
        // 3) Simple human verification challenge
        if(human !== verifyAnswer){
          newChallenge();
          showStatus('spam_verify', true);
          return;
        }
        // 4) Basic field sanity
        if(name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){
          showStatus('spam_fields', true);
          return;
        }
        // 5) Spam content heuristic
        const spamRe = /(https?:\/\/|www\.|<a\s|\[url=|viagra|casino|crypto|forex|seo\s+service|make\s+money|click\s+here)/i;
        if(spamRe.test(msg) || spamRe.test(name) || spamRe.test(company)){
          showStatus('spam_content', true);
          return;
        }
        // 6) Local submission rate limit (max 3 per 10 minutes)
        try {
          const key = 'unicrystal_rfq_ts';
          const now = Date.now();
          const recent = JSON.parse(localStorage.getItem(key) || '[]')
            .filter(ts => (now - ts) < 10*60*1000);
          if(recent.length >= 3){
            showStatus('spam_rate', true);
            return;
          }
          recent.push(now);
          localStorage.setItem(key, JSON.stringify(recent));
        } catch(err) {}

        const subject = encodeURIComponent('[RFQ] ' + (product||'LN/LT') + ' - ' + (company||name||'Inquiry'));
        const body = encodeURIComponent(
`Name: ${name}
Email: ${email}
Company: ${company}
Phone/WeChat: ${phone}
Country/Region: ${country}
City: ${city}
Product: ${product}
Quantity/Size: ${qty}

Requirements:
${msg}

--
Sent from unicrystal.cn website`
        );
        window.location.href = `mailto:Uni.Sales@outlook.com?subject=${subject}&body=${body}`;
        showStatus('f_mailto_ready', false);
        newChallenge();
      });
    }
  }

  function buildShare(){
    if(document.querySelector('.share-fab')) return;
    const fab = document.createElement('div');
    fab.className = 'share-fab-wrap';
    fab.innerHTML = `<button type="button" class="share-fab" data-share-trigger="site" aria-haspopup="true" aria-expanded="false" aria-label="Share Website">
      <span class="c-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/></svg></span>
      <span data-i18n="share_site">Share Website</span>
    </button>`;
    document.body.appendChild(fab);

    const pop = document.createElement('div');
    pop.className = 'share-pop';
    pop.id = 'sharePop';
    pop.setAttribute('role', 'dialog');
    pop.innerHTML = `<div class="share-pop-head">
        <div class="share-pop-title" data-i18n="share_title">Share Unicrystal</div>
        <button type="button" class="share-pop-close" aria-label="Close">&times;</button>
      </div>
      <div class="share-pop-main">
        <div class="share-pop-url" id="shareUrlText"></div>
        <div class="share-pop-actions">
          <button type="button" class="share-act" data-share-act="copy"><span class="c-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></span><span data-i18n="share_copy">Copy link</span></button>
          <a class="share-act" data-share-act="x" target="_blank" rel="noopener" href="#"><span class="c-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></span>X</a>
          <a class="share-act" data-share-act="linkedin" target="_blank" rel="noopener" href="#"><span class="c-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.61 0 4.28 2.37 4.28 5.45v6.29ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM3.56 20.45h3.56V9H3.56v11.45Z"/></svg></span>LinkedIn</a>
          <a class="share-act" data-share-act="email" href="#"><span class="c-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 7L2 7"/></svg></span><span data-i18n="share_email">E-mail</span></a>
        </div>
        <button type="button" class="share-act share-pop-wechat" data-share-act="wechat"><span class="c-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8.5 3C4.36 3 1 5.91 1 9.5c0 1.93.98 3.67 2.53 4.89L3 17l2.83-1.42c.83.23 1.72.42 2.67.42.3 0 .59-.02.88-.05A5.7 5.7 0 0 1 9 13.5C9 9.91 12.36 7 16.5 7c.31 0 .61.02.91.05C16.66 4.69 12.95 3 8.5 3Zm-2 4.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm4 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5ZM16.5 8C12.91 8 10 10.46 10 13.5s2.91 5.5 6.5 5.5c.82 0 1.6-.16 2.32-.36L21 20l-.44-2.2A5.24 5.24 0 0 0 23 13.5C23 10.46 20.09 8 16.5 8Zm-2.25 3.25a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Zm4.5 0a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"/></svg></span><span data-i18n="share_wechat">WeChat</span></button>
        <button type="button" class="share-act share-pop-native" data-share-act="native" data-i18n="share_native">More options</button>
        <p class="share-pop-status" id="shareStatus"></p>
      </div>
      <div class="share-qr-view">
        <div class="share-pop-title" data-i18n="share_wechat_title">Share via WeChat</div>
        <img class="share-qr-img" alt="WeChat share QR code">
        <p class="share-qr-note" data-i18n="share_wechat_note">Scan with WeChat, then tap ··· to share with friends or Moments</p>
        <p class="share-qr-note share-qr-inapp" data-i18n="share_wechat_inapp">Tap the top-right ··· to share with friends or Moments</p>
        <button type="button" class="share-act share-qr-back" data-share-act="back" data-i18n="share_back">Back</button>
      </div>`;
    document.body.appendChild(pop);

    let activeUrl = '';
    let activeTitle = '';
    let activeTrigger = null;

    function position(trigger){
      if(trigger.classList.contains('share-fab')){
        pop.style.left = 'auto'; pop.style.top = 'auto';
        pop.style.right = '22px'; pop.style.bottom = '80px';
      } else {
        const r = trigger.getBoundingClientRect();
        const w = pop.offsetWidth || 276;
        pop.style.left = Math.max(12, Math.min(r.left, window.innerWidth - w - 12)) + 'px';
        let top = r.bottom + 8;
        if(top + pop.offsetHeight > window.innerHeight - 12){
          top = Math.max(12, r.top - pop.offsetHeight - 8);
        }
        pop.style.top = top + 'px';
        pop.style.right = 'auto'; pop.style.bottom = 'auto';
      }
    }
    function showMain(){
      pop.querySelector('.share-pop-main').style.display = '';
      pop.querySelector('.share-qr-view').classList.remove('open');
      pop.querySelector('.share-pop-title').textContent = activeTitle || t('share_title');
    }
    function close(){
      if(pop.classList.contains('open')) showMain();
      pop.classList.remove('open');
      if(activeTrigger) activeTrigger.setAttribute('aria-expanded', 'false');
      activeTrigger = null;
    }
    function open(trigger, mode){
      const u = new URL(mode === 'products' ? 'products.html' : 'index.html', location.href);
      u.searchParams.set('lang', getLang());
      activeUrl = u.href;
      activeTitle = t(mode === 'products' ? 'share_products' : 'share_site') || t('share_title');
      pop.querySelector('.share-pop-title').textContent = activeTitle;
      activeTrigger = trigger;
      trigger.setAttribute('aria-expanded', 'true');
      document.getElementById('shareUrlText').textContent = activeUrl;
      document.getElementById('shareStatus').textContent = '';
      pop.querySelector('[data-share-act="x"]').href = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(activeUrl) + '&text=' + encodeURIComponent(activeTitle);
      pop.querySelector('[data-share-act="linkedin"]').href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(activeUrl);
      pop.querySelector('[data-share-act="email"]').href = 'mailto:?subject=' + encodeURIComponent(activeTitle) + '&body=' + encodeURIComponent(activeTitle + '\n' + activeUrl);
      pop.querySelector('[data-share-act="native"]').style.display = navigator.share ? '' : 'none';
      showMain();
      pop.classList.add('open');
      position(trigger);
    }
    function showWechat(){
      const inWechat = /MicroMessenger/i.test(navigator.userAgent);
      const qr = pop.querySelector('.share-qr-img');
      pop.querySelector('.share-pop-main').style.display = 'none';
      pop.querySelector('.share-qr-view').classList.add('open');
      pop.querySelector('.share-pop-title').textContent = t('share_wechat_title');
      qr.style.display = inWechat ? 'none' : '';
      qr.src = 'https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=8&data=' + encodeURIComponent(activeUrl);
      pop.querySelectorAll('.share-qr-note').forEach(el=>{
        el.style.display = el.classList.contains('share-qr-inapp') ? (inWechat ? '' : 'none') : (inWechat ? 'none' : '');
      });
      position(activeTrigger);
    }
    function copyLink(){
      const done = ()=>{ document.getElementById('shareStatus').textContent = t('share_copied') || 'Copied'; };
      const fail = ()=>{ document.getElementById('shareStatus').textContent = t('share_fail') || 'Copy failed'; };
      function fallback(){
        const ta = document.createElement('textarea');
        ta.value = activeUrl;
        ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy') ? done() : fail(); } catch(err){ fail(); }
        document.body.removeChild(ta);
      }
      if(navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(activeUrl).then(done).catch(fallback);
      } else fallback();
    }

    document.addEventListener('click', (e)=>{
      const trigger = e.target.closest('[data-share-trigger]');
      if(trigger){
        e.preventDefault();
        if(activeTrigger === trigger && pop.classList.contains('open')) close();
        else open(trigger, trigger.getAttribute('data-share-trigger'));
        return;
      }
      if(e.target.closest('.share-pop-close')){ close(); return; }
      const act = e.target.closest('[data-share-act]');
      if(act && pop.contains(act)){
        e.preventDefault();
        const kind = act.getAttribute('data-share-act');
        if(kind === 'copy') copyLink();
        else if(kind === 'wechat') showWechat();
        else if(kind === 'back') showMain();
        else if(kind === 'native' && navigator.share){
          navigator.share({title:activeTitle, text:t('footer_desc'), url:activeUrl}).catch(()=>{});
        } else if(kind === 'email'){
          window.location.href = act.href;
        } else {
          window.open(act.href, '_blank', 'noopener');
        }
        return;
      }
      if(!pop.contains(e.target)) close();
    });
    window.addEventListener('scroll', ()=>{ if(activeTrigger && !activeTrigger.classList.contains('share-fab')) position(activeTrigger); }, {passive:true});
    window.addEventListener('resize', ()=>{ if(activeTrigger) position(activeTrigger); });
    document.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') close(); });
  }

  function init(){ buildShare(); bind(); applyI18n(); }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
