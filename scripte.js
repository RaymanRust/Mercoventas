// ---------- CONFIGURACIÓN ----------
const USD_TO_CUP = 970;
let useCUP = false;

const BANNER_SLIDES = [
  { image: 'img/logop.png', },
  { image: 'img/banner2.jpg', text: 'Envíos gratis +9.9 USD' },
  { image: 'img/banner2.jpg', text: 'Siente lo nuevo' },
  { image: 'img/banner2.jpg', text: 'Sabados de Ofertas ' },
];

const CATEGORIES = [
  { id: 'todas', name: 'Todos los productos', icon: 'border-all' }, 
  { id: 'capacitores', name: 'Capacitores', icon: 'bolt' },
  { id: 'compresor', name: 'Compresores', icon: 'snowflake' },
  { id: 'electricas', name: 'Eléctricas', icon: 'bolt' },
  { id: 'herramientas', name: 'Herramientas', icon: 'tools' },
  { id: 'refrigeracion', name: 'Refrigeración y Clima', icon: 'snowflake' }, 
  { id: 'solar', name: 'Solar', icon: 'sun' },

];

// PRODUCTOS CON MÚLTIPLES CATEGORÍAS (array categories)
const PRODUCTS = [
  { id: 1, name: 'Aceite lubricante sintético para Refrigerante 134 PAG 46 (237 MlL)', desc: '', categories: ['refrigeracion'], images: ['img/productos/ac0051.jpg'], priceBase: 20, price1: 17.66, price2: 16.49, price3: 14.74 },
  { id: 2, name: 'Aceite para Bomba de Vacío Supercool 1L', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/ac004.jpg'], priceBase: 35, price1: 32.63, price2: 31.44, price3: 29.66 },
  { id: 3, name: 'Acoplador Rapido Amaricano de 2 vias 1/4', desc: '', categories: ['herramientas'], images: ['img/productos/Acoplador-rapido-amercano-de-2-vias.jpg','img/productos/Acoplador-rapido-amercano-de-2-vias1.jpg'], priceBase: 9, price1: 8.06, price2: 7.59, price3: 6.89 },
  { id: 4, name: 'Acoplador Rapido kit alta/baja plateado', desc: '', categories: ['herramientas'], images: ['img/productos/acoplador-rapido-kit-altabaja-plateado.jpg'], priceBase: 16, price1: 13.86, price2: 12.79, price3: 11.18 },
  { id: 5, name: 'Adaptador Corto 410', desc: '', categories: ['refrigeracion'], images: ['img/productos/adaptador-corto.jpg'], priceBase: 2.5, price1: 2.18, price2: 2.02, price3: 1.78 },
  { id: 6, name: 'Adaptador Para Broca 3/8', desc: '', categories: ['herramientas'], images: ['img/productos/ad002.jpg'], priceBase: 3, price1: 2.7, price2: 2.55, price3: 2.32 },
  { id: 7, name: 'Adaptador rotomartillo SDS PLUS 8"/200 mm', desc: '', categories: ['herramientas'], images: ['img/productos/adaptador-rotomartillo.jpg'], priceBase: 15, price1: 13.94, price2: 13.41, price3: 12.61 },
  /*AD-006*/{ id: 8, name: 'Adaptador Sierra Copa SDS-Metal1-1/4---8-17/6', desc: '', categories: ['herramientas'], images: ['img/productos/ad006.jpg'], priceBase: 5, price1: 4.51, price2: 4.26, price3: 3.89 },
  { id: 9, name: 'Aflojalo Todo WD40 450 ml', desc: '', categories: ['herramientas'], images: ['img/productos/af001.jpg'], priceBase: 5, price1: 4.38, price2: 4.06, price3: 3.6 },
  { id: 10, name: 'Alambre de Soldadura de estano 100g', desc: '', categories: ['herramientas'], images: ['img/productos/alambre-de-soldadura-de-estano.jpg'], priceBase: 10, price1: 9.04, price2: 8.56, price3: 7.83 },
  { id: 11, name: 'Alambre de Soldadura Solido 1kg', desc: '', categories: ['herramientas'], images: ['img/productos/alambre-de-soldadura-solido.jpg'], priceBase: 10.5, price1: 9.44, price2: 8.91, price3: 8.11 },
  { id: 12, name: 'Alambre para soldar C/ Nucleo Fundente 1kg - 0,8 mm', desc: '', categories: ['herramientas'], images: ['img/productos/alambre-para-soldar-con-nucleo-fundente.jpg'], priceBase: 10, price1: 8.76, price2: 8.14, price3: 7.21 },
  { id: 13, name: 'Alicate /Crimpadora Modular 7.5" (140811)', desc: '', categories: ['electricas'], images: ['img/productos/al021.jpg'], priceBase: 14, price1: 12.66, price2: 12, price3: 11 },
  { id: 14, name: 'Alicate de Corte Diagonal 7"', desc: '', categories: ['herramientas'], images: ['img/productos/alicate-de-corte-diagonal-7.jpg'], priceBase: 8, price1: 7.16, price2: 6.74, price3: 6.11 },
  { id: 15, name: 'Alicate de Crimpado con Ratchet 9"/23 cm- Acero de Alto Carbono (140801)', desc: '', categories: ['electricas'], images: ['img/productos/al022.jpg'], priceBase: 22, price1: 19.65, price2: 18.48, price3: 16.72 },
  /*AL-006*/{ id: 16, name: 'Alicate de Presión Curva 7/180mm (110201)', desc: '', categories: ['herramientas'], images: ['img/productos/al006.jpg'], priceBase: 7, price1: 6.31, price2: 5.96, price3: 5.44 },
  { id: 17, name: 'Alicate para Engarzar/Crimpar conectores modulares: 4P. 6P y 8P (8"/200) (140802)', desc: '', categories: ['electricas'], images: ['img/productos/al023.jpg'], priceBase: 20, price1: 18.06, price2: 17.08, price3: 15.63 },
  { id: 18, name: 'Alicate punta curva 6"', desc: '', categories: ['herramientas'], images: ['img/productos/alicate-punta-curva-6.jpg'], priceBase: 5, price1: 4.5, price2: 4.24, price3: 3.87 },
  { id: 19, name: 'Alicate Punta Curva 6"/160 mm', desc: '', categories: ['herramientas'], images: ['img/productos/al012.jpg'], priceBase: 5, price1: 4.5, price2: 4.24, price3: 3.87 },
  { id: 20, name: 'Alicate Punta Curva 8"/200 mm', desc: '', categories: ['herramientas'], images: ['img/productos/al013.jpg'], priceBase: 6, price1: 5.43, price2: 5.15, price3: 4.72 },
  { id: 21, name: 'Alicate Punta Larga 8"/200 mm', desc: '', categories: ['herramientas'], images: ['img/productos/al015.jpg'], priceBase: 7, price1: 6.31, price2: 5.96, price3: 5.45 },
  { id: 22, name: 'Alicate punta larga de 6"', desc: '', categories: ['herramientas'], images: ['img/productos/alicate-punta-larga-6.jpg'], priceBase: 6.5, price1: 5.64, price2: 5.21, price3: 4.56 },
  { id: 23, name: 'Alicate Sellador Ct-201-7 mm', desc: '', categories: ['herramientas'], images: ['img/productos/al016.jpg'], priceBase: 10, price1: 8.94, price2: 8.42, price3: 7.62 },
  { id: 24, name: 'Alicatede Multifuncion C/ Bolsa 11 en 1', desc: '', categories: ['herramientas'], images: ['img/productos/alicate-multifuncion-con-bolsa-11enuno.jpg','img/productos/al011.jpg'], priceBase: 5.5, price1: 4.93, price2: 4.65, price3: 4.22 },
  { id: 25, name: 'Alicatede Presion recto 10"', desc: '', categories: ['herramientas'], images: ['img/productos/alicate-de-presion-recto-10.jpg'], priceBase: 8, price1: 6.9, price2: 6.35, price3: 5.53 },
  { id: 26, name: 'Alicatede punta curva de 8"', desc: '', categories: ['herramientas'], images: ['img/productos/alicate-punta-curva-8.jpg'], priceBase: 6, price1: 5.43, price2: 5.15, price3: 4.72 },
  { id: 27, name: 'Arandelas Autoblocantes de 4mm', desc: '', categories: ['herramientas'], images: ['img/productos/arandela-autoblocante-de-4mm.jpg'], priceBase: 1.6, price1: 1.44, price2: 1.35, price3: 1.23 },
  { id: 28, name: 'Arandelas Autoblocantes de 6mm', desc: '', categories: ['herramientas'], images: ['img/productos/arandela-autoblocante-de-6mm.jpg'], priceBase: 1.9, price1: 1.68, price2: 1.57, price3: 1.41 },
  /*AS-001*/{ id: 29, name: 'Aspa Motor de Lic Oster 401618', desc: '', categories: ['herramientas'], images: ['img/productos/as001.jpg'], priceBase: 2, price1: 1.75, price2: 1.62, price3: 1.43 },
  { id: 30, name: 'Aspa para Micromotor  Refrigerador Fino', desc: '', categories: ['herramientas'], images: ['img/productos/aspa-para-micromotor-refrigerador-fina.jpg'], priceBase: 2.5, price1: 2.24, price2: 2.11, price3: 1.91 },
  { id: 31, name: 'Aspa para Micromotor 0 Fan Eje Gordo', desc: '', categories: ['herramientas'], images: ['img/productos/aspa-para-micromotor-o-fan-eje-gorda.jpg'], priceBase: 2, price1: 1.85, price2: 1.78, price3: 1.67 },
  /*AS-004*/{ id: 32, name: 'Aspa/Paleta Split 3p 5-16 CW CLK112/18 401x115mm (C-1513)', desc: '', categories: ['herramientas'], images: ['img/productos/as004.jpg'], priceBase: 18, price1: 16.34, price2: 15.51, price3: 14.27 },
  /*AS-005*/{ id: 33, name: 'Aspa/Paleta Split C/Aro 4p C/B 12mm CW 320x87mm (C-9840)', desc: '', categories: ['herramientas'], images: ['img/productos/as005.jpg'], priceBase: 18, price1: 16.54, price2: 15.81, price3: 14.71 },
  /*AS-006*/{ id: 34, name: 'Aspa/PaletaSplit 3p HEASC-18/24 465x150mm (C-9173)', desc: '', categories: ['herramientas'], images: ['img/productos/as006.jpg'], priceBase: 15, price1: 13.76, price2: 13.14, price3: 12.21 },
  /*BA-001*/{ id: 35, name: 'Base para evaporador de split Universal', desc: '', categories: ['herramientas'], images: ['img/productos/ba001.jpg'], priceBase: 2, price1: 1.76, price2: 1.65, price3: 1.47 },
  { id: 36, name: 'Bateria 12V 1.3 AH', desc: '', categories: ['herramientas','electricas'], images: ['img/productos/ba005.jpg'], priceBase: 20, price1: 18.25, price2: 17.37, price3: 16.05 },
  { id: 37, name: 'Bateria 20V 4.0 AH modelo P8', desc: '', categories: ['herramientas','electricas'], images: ['img/productos/ba007.jpg'], priceBase: 50, price1: 47.7, price2: 46.54, price3: 44.82 },
  { id: 38, name: 'Bateria de LiFePO4 12V 200Ah', desc: '', categories: ['solar'], images: ['img/productos/bateria lifepo4 12V 200Ah.jpeg'], priceBase: 550, price1: 550, price2: 550, price3: 550 },
  { id: 39, name: 'Bateria de Lifepo4 24V 200Ah', desc: '', categories: ['solar'], images: ['img/productos/bateria lifepo4 24V 200Ah.jpeg'], priceBase: 1200, price1: 1200, price2: 1200, price3: 1200  },
  { id: 40, name: 'Bateria de Lifepo4 48V 100Ah', desc: '', categories: ['solar'], images: ['img/productos/bateria lifepo4 48V 100Ah.jpeg'], priceBase: 1050, price1: 1050, price2: 1050, price3: 1040 },
  { id: 41, name: 'Batería inteligente PowMr Lifepo4 de 51.2V 100Ah 5 kw/h (con accesorios)', desc: '', categories: ['solar'], images: ['img/productos/ba012.jpg'], priceBase: 1100, price1: 1100, price2: 1100, price3: 1050 },
  /*BA-016*/ { id: 42, name: 'Bateria PowerMr de 51.2V de 280Ah (con accesorios)', desc: '', categories: ['solar'], images: ['img/productos/ba016.jpg'], priceBase: 3000, price1: 3000, price2: 3000, price3: 3000 },
  { id: 43, name: 'Bateria PowMr Lifepo4 de 25.6V 200Ah 5120Wh', desc: '', categories: ['solar'], images: ['img/productos/ba0131.jpg'], priceBase: 1200, price1: 1200, price2: 1200, price3: 1200 },
  { id: 44, name: 'Baterías recargables 3.7V- 2000 MAH (pack de 4 u)', desc: '', categories: ['herramientas','electricas'], images: ['img/productos/ba008.jpg'], priceBase: 7, price1: 6.37, price2: 6.05, price3: 5.58 },
  { id: 45, name: 'Bimetal 2 ter open 15c close 0c', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi001.jpg'], priceBase: 2.5, price1: 2.13, price2: 1.94, price3: 1.67 },
  { id: 46, name: 'Bimetal Asiatico 2 ter N13 de 13c close 4c', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi002.jpg'], priceBase: 2.5, price1: 2.13, price2: 1.94, price3: 1.66 },
  { id: 47, name: 'Bimetal Bombom L45-22f', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi005.jpg'], priceBase: 3, price1: 2.6, price2: 2.41, price3: 2.11 },
  { id: 48, name: 'Bimetal Bombom Mabe Negro L60-32f', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi007.jpg'], priceBase: 2.5, price1: 2.2, price2: 2.05, price3: 1.82 },
  { id: 49, name: 'Bimetal Bombom Mabe Soporte L50-30f', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi008.jpg'], priceBase: 3, price1: 2.6, price2: 2.4, price3: 2.1 },
  { id: 50, name: 'Bimetal Bombom Negro L60-32f (cable rojo)', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi009.jpg'], priceBase: 3, price1: 2.62, price2: 2.42, price3: 2.14 },
  { id: 51, name: 'Bimetal Bombom Termico Defrost L 70-50F', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi010.jpg'], priceBase: 3, price1: 2.6, price2: 2.41, price3: 2.11 },
  { id: 52, name: 'Bimetal Bombon L60-40f c/gancho ML 60', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi012.jpg'], priceBase: 3, price1: 2.76, price2: 2.64, price3: 2.46 },
  { id: 53, name: 'Bimetal Bombon L70 -50f c/gancho ML70', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi013.jpg'], priceBase: 3, price1: 2.76, price2: 2.64, price3: 2.46 },
  { id: 54, name: 'Bimetal LG 3 ter con fusible KSD 2002 DCM', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi017.jpg'], priceBase: 3.2, price1: 2.86, price2: 2.68, price3: 2.42 },
  { id: 55, name: 'Bimetal LG con fusible 4 ter close 4c open 13c', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi019.jpg'], priceBase: 3, price1: 2.64, price2: 2.46, price3: 2.2 },
  { id: 56, name: 'Bimetal LG con fusible indepdte 3 ter open 8c close -4c', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi020.jpg'], priceBase: 3, price1: 2.61, price2: 2.42, price3: 2.13 },
  { id: 57, name: 'Bimetal LG/SAM 2 ter N13 de open 13c a 4c', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi021.jpg'], priceBase: 2.5, price1: 2.14, price2: 1.96, price3: 1.69 },
  { id: 58, name: 'Bimetal Nev elect/lux/Mabe P001 16a 250V', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi022.jpg'], priceBase: 3, price1: 2.63, price2: 2.44, price3: 2.17 },
  { id: 59, name: 'Bimetal Nev N12-5 Ope12 c-Close 5 C (0857) KSD 2008', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi023.jpg'], priceBase: 3, price1: 2.71, price2: 2.57, price3: 2.35 },
  { id: 60, name: 'Bimetal Nev Term Defrost Gancho L50-30F', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi024.jpg'], priceBase: 3, price1: 2.61, price2: 2.41, price3: 2.11 },
  { id: 61, name: 'Bimetal Nev Term Defrost gancho L55-35F', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi025.jpg'], priceBase: 3, price1: 2.6, price2: 2.4, price3: 2.1 },
  { id: 62, name: 'Bimetal Nev Term Defrost s/Gancho L50-30F', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi026.jpg'], priceBase: 3, price1: 2.62, price2: 2.43, price3: 2.15 },
  { id: 63, name: 'Bimetal Nev/cabl.Defr.gan/comp L45-25F', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi027.jpg'], priceBase: 3, price1: 2.61, price2: 2.41, price3: 2.11 },
  { id: 64, name: 'Bimetal Nev/Defrost/gancho comp L60-40F', desc: '', categories: ['refrigeracion'], images: ['img/productos/bi028.jpg'], priceBase: 3, price1: 2.6, price2: 2.4, price3: 2.09 },
  { id: 65, name: 'Bomb Vacio 3CFM 1/3HP115V 2Etapas Cowplandt', desc: '', categories: ['refrigeracion'], images: ['img/productos/bo0061.jpg'], priceBase: 220, price1: 200.37, price2: 190.56, price3: 175.84 },
  { id: 66, name: 'Bomb Vacio 5CFM 1/2HP 115V 2Etapas PR 1 Cowplandt', desc: '', categories: ['refrigeracion'], images: ['img/productos/bo0062.jpg'], priceBase: 240, price1: 221.97, price2: 212.95, price3: 199.42 },
  { id: 67, name: 'Bomba de agua 1/2 hp 110V TREVI', desc: '', categories: ['refrigeracion'], images: ['img/productos/bo0015.jpg'], priceBase: 50, price1: 44.4, price2: 41.6, price3: 37.4 },
  { id: 68, name: 'Bomba de aire para neumáticos 101-150 psi 12V 120W 8000mAh con función Power Bank', desc: '', categories: ['herramientas'], images: ['img/productos/bo0012.jpg'], priceBase: 35, price1: 30.12, price2: 27.68, price3: 24.02 },
  { id: 69, name: 'Bomba de aire para neumáticos 150 psi 14.8 Wh 5V/1A', desc: '', categories: ['refrigeracion'], images: ['img/productos/bo0013.jpg'], priceBase: 35, price1: 30.26, price2: 27.89, price3: 24.34 },
  { id: 70, name: 'Bomba de aire para neumáticos 150 psi 18.72Wh 5V/2A', desc: '', categories: ['refrigeracion'], images: ['img/productos/bo0014.jpg'], priceBase: 40, price1: 34.7, price2: 32.04, price3: 28.06 },
  { id: 71, name: 'Bombillo para Refrigeradores Led 2W 110V (E-14)', desc: '', categories: ['refrigeracion'], images: ['img/productos/bo007.jpg'], priceBase: 3, price1: 2.74, price2: 2.6, price3: 2.4 },
  { id: 72, name: 'Bombillo para Refrigeradores Led 2W 110V (E-17)', desc: '', categories: ['refrigeracion'], images: ['img/productos/bo0071.jpg'], priceBase: 3, price1: 2.71, price2: 2.56, price3: 2.35 },
  { id: 73, name: 'Boquillas/puntas para soldadura (P812161-TP0.8)', desc: '', categories: ['herramientas'], images: ['img/productos/bo010.jpg'], priceBase: 7, price1: 6.25, price2: 5.88, price3: 5.32 },
  { id: 74, name: 'Boquillas/puntas para soldadura (P812161-TP1.0)', desc: '', categories: ['herramientas'], images: ['img/productos/bo011.jpg'], priceBase: 7, price1: 6.25, price2: 5.88, price3: 5.32 },
  { id: 75, name: 'Botón Universal de lavadora', desc: '', categories: ['herramientas'], images: ['img/productos/bo009.jpg'], priceBase: 2, price1: 1.82, price2: 1.73, price3: 1.6 },
  { id: 76, name: 'Breaker DC de 63A ', desc: '', categories: ['solar','electricas'], images: ['img/productos/breaker 63 DC.jpg'], priceBase: 28, price1: 23.83, price2: 21.75, price3: 18.62 },
  { id: 77, name: 'Breaker doble AC de 16A 120/240V', desc: '', categories: ['solar','electricas'], images: ['img/productos/Breaker 16 AC.jpg'], priceBase: 4, price1: 3.57, price2: 3.35, price3: 3.03 },
  { id: 78, name: 'Breaker doble AC de 32A 120/240V', desc: '', categories: ['solar','electricas'], images: ['img/productos/breaker 32 AC.jpg'], priceBase: 4, price1: 3.55, price2: 3.33, price3: 3 },
  { id: 79, name: 'Breker AC C-100 100 amp 230-400 V 2Polos EARU', desc: '', categories: ['electricidad'], images: ['img/productos/br0053.jpg'], priceBase: 25, price1: 22.26, price2: 20.9, price3: 18.84 },
  { id: 80, name: 'Breker AC C-125 125 amp 230-400 V 2Polos EARU', desc: '', categories: ['electricidad'], images: ['img/productos/br0054.jpg'], priceBase: 25, price1: 22.18, price2: 20.77, price3: 18.66 },
  { id: 81, name: 'Breker AC C-80 80 amp 230-400 V 2Polos EARU', desc: '', categories: ['electricidad'], images: ['img/productos/br0052.jpg'], priceBase: 20, price1: 18.2, price2: 17.31, price3: 15.96 },
  /*BR-0068*/{id: 82, name: 'Breker DC 100 amp / 1000VDC 2Polos EARU', desc: '', categories: ['electricidad','solar'], images: ['img/productos/br0068.jpg'], priceBase: 35, price1: 31.26, price2: 29.39, price3: 26.59 },
  /*BR-0069*/{ id: 83, name: 'Breker DC 125 amp / 1000VDC 2Polos EARU', desc: '', categories: ['electricidad','solar'], images: ['img/productos/br0069.jpg'], priceBase: 35, price1: 31.10, price2: 29.14, price3: 26.22 },
  { id: 84, name: 'Breker DC 20 amp / 1000VDC 2Polos  EARU', desc: '', categories: ['electricas'], images: ['img/productos/br0062.jpg'], priceBase: 20, price1: 17.4, price2: 16.11, price3: 14.16 },
  { id: 85, name: 'Breker DC 25 amp / 1000VDC 2Polos  EARU', desc: '', categories: ['electricas'], images: ['img/productos/br0063.jpg'], priceBase: 20, price1: 17.36, price2: 16.05, price3: 14.07 },
  /*BR-0064*/{ id: 86, name: 'Breker DC 32 amp / 1000VDC 2Polos EARU', desc: '', categories: ['solar','electricidad'], images: ['img/productos/br0064.jpg'], priceBase: 20, price1: 17.36, price2: 16.04, price3: 14.06 },
  /*BR-0065*/{ id: 87, name: 'Breker DC 40 amp / 1000VDC 2Polos EARU', desc: '', categories: ['electricidad','solar'], images: ['img/productos/br0065.jpg'], priceBase: 25, price1: 21.31, price2: 19.47, price3: 16.71 },
  /*BR-0067*/{ id: 88, name: 'Breker DC 63 amp / 1000VDC 2Polos EARU', desc: '', categories: ['electricidad','solar'], images: ['img/productos/br0067.jpg'], priceBase: 28, price1: 23.83, price2: 21.75, price3: 18.62 },
  { id: 89, name: 'Breker Extintor en aeresol', desc: '', categories: ['solar','electricidad'], images: ['img/productos/br0070.jpg'], priceBase: 10, price1: 8.71, price2: 8.07, price3: 7.1 },
  { id: 90, name: 'Bridas/Tirrap 4,8x430mm (100 pcs)', desc: '', categories: ['herramientas'], images: ['img/productos/br016.jpg'], priceBase: 7, price1: 6.31, price2: 5.97, price3: 5.45 },
  { id: 91, name: 'Bridas/Tirrap 6,8x300 mm (100 pcs)', desc: '', categories: ['herramientas'], images: ['img/productos/br017.jpg'], priceBase: 7.2, price1: 6.46, price2: 6.08, price3: 5.53 },
  { id: 92, name: 'Bridas/Tirrap 6,8x350 mm (100 pcs)', desc: '', categories: ['herramientas'], images: ['img/productos/br018.jpg'], priceBase: 7.2, price1: 6.45, price2: 6.07, price3: 5.5 },
  { id: 93, name: 'Bridas/Tirrap 6,8x400 mm (100 pcs)', desc: '', categories: ['herramientas'], images: ['img/productos/br019.jpg'], priceBase: 8, price1: 7.21, price2: 6.81, price3: 6.21 },
  { id: 94, name: 'Broca 50 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br021.jpg'], priceBase: 10, price1: 8.76, price2: 8.14, price3: 7.21 },
  { id: 95, name: 'Broca 65 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br022.jpg'], priceBase: 11, price1: 9.55, price2: 8.83, price3: 7.74 },
  { id: 96, name: 'Broca adiamantada 1-1/4"(32 mm) ,vástago 9.5 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br026.jpg'], priceBase: 6, price1: 5.43, price2: 5.14, price3: 4.71 },
  { id: 97, name: 'Broca adiamantada 1-1/8"(28 mm) ,vástago 9.5 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br027.jpg'], priceBase: 5, price1: 4.55, price2: 4.32, price3: 3.98 },
  { id: 98, name: 'Broca adiamantada 1-3/16"(30 mm) ,vástago 9.5 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br028.jpg'], priceBase: 6, price1: 5.4, price2: 5.1, price3: 4.65 },
  { id: 99, name: 'Broca adiamantada 1"(25 mm) ,vástago 9.5 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br024.jpg'], priceBase: 5, price1: 4.53, price2: 4.29, price3: 3.93 },
  { id: 100, name: 'Broca adiamantada 15/32"(12 mm) ,vástago 8 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br029.jpg'], priceBase: 3.5, price1: 3.1, price2: 2.89, price3: 2.59 },
  { id: 101, name: 'Broca adiamantada 2"(50 mm) ,vástago 9.5 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br030.jpg'], priceBase: 10, price1: 9.01, price2: 8.51, price3: 7.77 },
  { id: 102, name: 'Broca adiamantada 3/8"(10 mm) ,vástago 8 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br031.jpg'], priceBase: 3, price1: 2.65, price2: 2.48, price3: 2.22 },
  { id: 103, name: 'Broca Concreto SDS PLUS Hexagonal 10 x 210 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br032.jpg'], priceBase: 3, price1: 2.67, price2: 2.5, price3: 2.26 },
  { id: 104, name: 'Broca Escalonada (Set 3 piezas 4-12,4-20,3-12 mm) con Estuche', desc: '', categories: ['herramientas'], images: ['img/productos/br033.jpg'], priceBase: 8, price1: 7.17, price2: 6.76, price3: 6.14 },
  { id: 105, name: 'Broca Escalonada 4-32 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br035.jpg'], priceBase: 12, price1: 10.67, price2: 10.01, price3: 9.01 },
  { id: 106, name: 'Broca HSS/Barrena P/metal 10mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br037.jpg'], priceBase: 1.8, price1: 1.59, price2: 1.48, price3: 1.32 },
  { id: 107, name: 'Broca HSS/Barrena P/metal 12mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br038.jpg'], priceBase: 2, price1: 1.78, price2: 1.67, price3: 1.5 },
  { id: 108, name: 'Broca HSS/Barrena P/metal 2 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br039.jpg'], priceBase: 0.15, price1: 0.13, price2: 0.12, price3: 0.11 },
  { id: 109, name: 'Broca HSS/Barrena P/metal 2,5mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br040.jpg'], priceBase: 0.18, price1: 0.16, price2: 0.15, price3: 0.13 },
  /*BR-0411*/{ id: 110, name: 'Broca HSS/Barrena P/metal 3,5 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br0411.jpg'], priceBase: 0.25, price1: 0.22, price2: 0.20, price3: 0.18 },
  { id: 111, name: 'Broca HSS/Barrena P/metal 3mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br041.jpg'], priceBase: 0.2, price1: 0.17, price2: 0.16, price3: 0.14 },
  { id: 112, name: 'Broca HSS/Barrena P/metal 4,5mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br042.jpg'], priceBase: 0.35, price1: 0.31, price2: 0.29, price3: 0.26 },
  { id: 113, name: 'Broca HSS/Barrena P/metal 4mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br043.jpg'], priceBase: 0.35, price1: 0.31, price2: 0.29, price3: 0.26 },
  { id: 114, name: 'Broca HSS/Barrena P/metal 5mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br044.jpg'], priceBase: 1.2, price1: 1.07, price2: 1.01, price3: 0.91 },
  { id: 115, name: 'Broca HSS/Barrena P/metal 6mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br045.jpg'], priceBase: 0.6, price1: 0.52, price2: 0.49, price3: 0.43 },
  { id: 116, name: 'Broca HSS/Barrena P/metal 7mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br046.jpg'], priceBase: 0.65, price1: 0.58, price2: 0.54, price3: 0.49 },
  { id: 117, name: 'Broca HSS/Barrena P/metal 8mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/br047.jpg'], priceBase: 0.80, price1: 0.70, price2: 0.66, price3: 0.58 },
  { id: 118, name: 'Broca para martillo SDS plus 10 x 110 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br051.jpg'], priceBase: 2, price1: 1.75, price2: 1.62, price3: 1.44 },
  { id: 119, name: 'Broca para martillo SDS plus 10 x 160 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br049.jpg'], priceBase: 2.5, price1: 2.18, price2: 2.02, price3: 1.79 },
  /*BR-0531*/{ id: 120, name: 'Broca para Martillo SDS Plus 10x 210mm', desc: '', categories: ['herramientas'], images: ['img/productos/br0531.jpg'], priceBase: 2.50, price1: 2.23, price2: 2.09, price3: 1.88 },
  /*BR-0532*/{ id: 121, name: 'Broca para Martillo SDS Plus 12x 210mm', desc: '', categories: ['herramientas'], images: ['img/productos/br0532.jpg'], priceBase: 4, price1: 3.47, price2: 3.20, price3: 2.81 },
  /*BR-0533*/{ id: 122, name: 'Broca para Martillo SDS Plus 14x 210mm', desc: '', categories: ['herramientas'], images: ['img/productos/br0533.jpg'], priceBase: 4.50, price1: 3.93, price2: 3.65, price3: 3.22 },
  /*BR-052*/{ id: 123, name: 'Broca para martillo SDS plus 8 x 110 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br052.jpg'], priceBase: 2, price1: 1.75, price2: 1.62, price3: 1.43 },
  { id: 124, name: 'Broca para martillo SDS plus 8 x 160 mm', desc: '', categories: ['herramientas'], images: ['img/productos/br050.jpg'], priceBase: 2.2, price1: 1.92, price2: 1.78, price3: 1.57 },
  { id: 125, name: 'Broca/Sierra Para Agujeros de Concreto 100 mm x72 mm c/extensión 90mm', desc: '', categories: ['herramientas'], images: ['img/productos/br055.jpg'], priceBase: 22, price1: 19.66, price2: 18.49, price3: 16.74 },
  { id: 126, name: 'Broca/Sierra Para Agujeros de Concreto 120 mm x72 mm c/extensión 90mm', desc: '', categories: ['herramientas'], images: ['img/productos/br056.jpg'], priceBase: 28, price1: 25.26, price2: 23.89, price3: 21.84 },
  /*BR-058*/{ id: 127, name: 'Broca/Sierra Para Agujeros de Concreto 50 mm x72 mm c/extensión 90mm', desc: '', categories: ['herramientas'], images: ['img/productos/br058-1.jpg','img/productos/br058.jpg'], priceBase: 15, price1: 13.10, price2: 12.16, price3: 10.73 },
  /*BR-060*/{ id: 128, name: 'Broca/Sierra Para Agujeros de Concreto 80 mm x72 mm c/extensión 90mm', desc: '', categories: ['herramientas'], images: ['img/productos/br060-1.jpg','img/productos/br060.jpg'], priceBase: 16, price1: 13.98, price2: 12.97, price3: 11.45 },
  /*BR-0471*/{ id: 129, name: 'Brocas Para Azulejo y Vidrio 4mm /und', desc: '', categories: ['herramientas'], images: ['img/productos/br0471.jpg'], priceBase: 1.50, price1: 1.32, price2: 1.23, price3: 1.10 },
  /*BR-0472*/{ id: 130, name: 'Brocas Para Azulejo y Vidrio 5mm /und', desc: '', categories: ['herramientas'], images: ['img/productos/br0472.jpg'], priceBase: 1.75, price1: 1.54, price2: 1.43, price3: 1.28 },
  /*BR-0475*/{ id: 131, name: 'Brocas Para Azulejo y Vidrio 8mm /und', desc: '', categories: ['herramientas'], images: ['img/productos/br0475.jpg'], priceBase: 2.20, price1: 1.93, price2: 1.79, price3: 1.59 },
  { id: 132, name: 'Brocha de Aluminio para Limpiar Evaporador', desc: '', categories: ['herramientas'], images: ['img/productos/br061.jpg'], priceBase: 5, price1: 4.48, price2: 4.22, price3: 3.83 },
  /*CA-002*/{ id: 133, name: 'Cable de Olla Reyna AAA 1.5m', desc: '', categories: ['electricas'], images: ['img/productos/ca002.jpg'], priceBase: 4.50, price1: 4.14, price2: 3.95, price3: 3.68 },
  { id: 134, name: 'Cable Eléctrico Doble Royal Cord -90/10 #10 x metro', desc: '', categories: ['electricas'], images: ['img/productos/ca004.jpg'], priceBase: 1.2, price1: 1.07, price2: 1.01, price3: 0.91 },
  { id: 135, name: 'Cable Eléctrico Doble Royal Cord -90/10 #12 x metro', desc: '', categories: ['electricas'], images: ['img/productos/ca005.jpg'], priceBase: 1, price1: 0.88, price2: 0.83, price3: 0.74 },
  { id: 136, name: 'Cable Eléctrico Doble Royal Cord -90/10 #14 x metro', desc: '', categories: ['electricas'], images: ['img/productos/ca006.jpg'], priceBase: 1.5, price1: 1.39, price2: 1.34, price3: 1.25 },
  { id: 137, name: 'Cable Eléctrico Individual Negro #12x328FT x metro', desc: '', categories: ['electricas'], images: ['img/productos/ca007.jpg'], priceBase: 0.3, price1: 0.27, price2: 0.25, price3: 0.22 },
  { id: 138, name: 'Cable Eléctrico Individual Rojo #12x328FT x metro', desc: '', categories: ['electricas'], images: ['img/productos/ca008.jpg'], priceBase: 0.3, price1: 0.27, price2: 0.25, price3: 0.22 },
  /*CA-011*/{id: 139,name: 'Cable Electrico Triple Royal Core -90/10# 10', desc: '', categories: ['electricas'], images: ['img/productos/ca011.jpg','img/productos/ca011-1.jpg'], priceBase: 1.50, price1: 1.33, price2: 1.25, price3: 1.12 },
  { id: 140, name: 'Cable original para estacion de energia portatil 3m', desc: '', categories: ['solar'], images: ['img/productos/Cable original para estacion de energia portatil.jpeg'], priceBase: 40, price1: 34.97, price2: 32.45, price3: 28.68 },
  { id: 141, name: 'Cable original para estacion de energia portatil 5m', desc: '', categories: ['solar'], images: ['img/productos/Cable original para estacion de energia portatil.jpeg'], priceBase: 60, price1: 52.67, price2: 49.01, price3: 43.52 },
  { id: 142, name: 'Cable original para estaciones de energia portatil (ECOFLOW) de 12 AWG con conectores MC4 a XT60i (6 mts)', desc: '', categories: ['solar','electricidad'], images: ['img/productos/ca0143.jpg'], priceBase: 65, price1: 57.27, price2: 53.4, price3: 47.6 },
  { id: 143, name: 'Cable original para estaciones de energia portatil (ECOFLOW) de 12 AWG con conectores MC4 a XT60i (7,62 mts)', desc: '', categories: ['solar'], images: ['img/productos/ca0144.jpg'], priceBase: 75, price1: 75, price2: 75, price3: 75 },
  { id: 144, name: 'Cable original para estaciones de energia portatil (ECOFLOW) de 12 AWG con conectores MC4 a XT60i (9,15 mts)', desc: '', categories: ['solar'], images: ['img/productos/ca0145.jpg'], priceBase: 90, price1: 90, price2: 90, price3: 90 },
  { id: 145, name: 'Cables de Prueba de jucón con protector puntas', desc: '', categories: ['herramientas', 'electricidad'], images: ['img/productos/ca014.jpg'], priceBase: 2, price1: 1.73, price2: 1.6, price3: 1.4 },
  { id: 146, name: 'Caja de breker de hasta 36 puestos tipo ABS C-45 interior/exterior impermeable', desc: '', categories: ['electricas'], images: ['img/productos/CA0175.jpg'], priceBase: 80, price1: 71.78, price2: 67.67, price3: 61.51 },
  { id: 147, name: 'Caja de breker de hasta 8 puestos individuales', desc: '', categories: ['herramientas'], images: ['img/productos/ca016.jpg'], priceBase: 12, price1: 10.3, price2: 9.45, price3: 8.18 },
  { id: 148, name: 'Caja de breker de hasta 8 puestos individuales ABS C-45 interior/exterior impermeable', desc: '', categories: ['electricas'], images: ['img/productos/CA0161.jpg'], priceBase: 25, price1: 22.72, price2: 21.58, price3: 19.87 },
  /*CA-017*/{id: 149,name: 'Caja de breker doble-triple INTERIOR', desc: '', categories: ['electricas'], images: ['img/productos/ca017.jpg'], priceBase: 4, price1: 3.55, price2: 3.33, price3: 3.00 },
  { id: 150, name: 'Caja de cable (Estanca) 100 x 100 cm x 1/2¨-ABS', desc: '', categories: ['electricas'], images: ['img/productos/CA018.jpg'], priceBase: 3.5, price1: 3.08, price2: 2.87, price3: 2.55 },
  { id: 151, name: 'Calso de Goma (Amortiguador) Universal para compresores', desc: '', categories: ['herramientas'], images: ['img/productos/ca019.jpg'], priceBase: 2.5, price1: 2.35, price2: 2.28, price3: 2.17 },
  { id: 152, name: 'Capacitor Arranque 130-156 mf 220V Plastico', desc: '', categories: ['capacitores'], images: ['img/productos/ca086.jpg'], priceBase: 5, price1: 4.33, price2: 3.99, price3: 3.49 },
  { id: 153, name: 'Capacitor Arranque 56-72mf 220V plastico', desc: '', categories: ['capacitores'], images: ['img/productos/ca080.jpg'], priceBase: 4.5, price1: 3.86, price2: 3.55, price3: 3.07 },
  { id: 154, name: 'Capacitor de 1 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca020.jpg'], priceBase: 1, price1: 0.85, price2: 0.78, price3: 0.67 },
  { id: 155, name: 'Capacitor de 1,2 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca021.jpg'], priceBase: 1.5, price1: 1.26, price2: 1.13, price3: 0.95 },
  { id: 156, name: 'Capacitor de 1,5 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca022.jpg'], priceBase: 1.8, price1: 1.56, price2: 1.44, price3: 1.26 },
  { id: 157, name: 'Capacitor de 10 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca036.jpg'], priceBase: 3.5, price1: 2.97, price2: 2.7, price3: 2.31 },
  { id: 158, name: 'Capacitor de 12 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca037.jpg'], priceBase: 4, price1: 3.39, price2: 3.09, price3: 2.64 },
  { id: 159, name: 'Capacitor de 15 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca038.jpg'], priceBase: 4, price1: 3.39, price2: 3.08, price3: 2.62 },
  { id: 160, name: 'Capacitor de 2 mf 450v de tarjeta cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca023.jpg'], priceBase: 2, price1: 1.76, price2: 1.64, price3: 1.45 },
  { id: 161, name: 'Capacitor de 2,5 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca024.jpg'], priceBase: 2, price1: 1.78, price2: 1.67, price3: 1.51 },
  { id: 162, name: 'Capacitor de 3 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca025.jpg'], priceBase: 2, price1: 1.67, price2: 1.5, price3: 1.25 },
  { id: 163, name: 'Capacitor de 3.5 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca026.jpg'], priceBase: 2, price1: 1.69, price2: 1.53, price3: 1.3 },
  { id: 164, name: 'Capacitor de 4 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca027.jpg'], priceBase: 2.2, price1: 1.94, price2: 1.81, price3: 1.62 },
  { id: 165, name: 'Capacitor de 4.5 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca028.jpg'], priceBase: 2.2, price1: 1.86, price2: 1.69, price3: 1.44 },
  { id: 166, name: 'Capacitor de 5 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca029.jpg'], priceBase: 2.2, price1: 1.92, price2: 1.79, price3: 1.58 },
  { id: 167, name: 'Capacitor de 6 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca030.jpg'], priceBase: 3, price1: 2.51, price2: 2.27, price3: 1.9 },
  { id: 168, name: 'Capacitor de 6.5 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca031.jpg'], priceBase: 3, price1: 2.49, price2: 2.24, price3: 1.85 },
  { id: 169, name: 'Capacitor de 7 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca032.jpg'], priceBase: 3, price1: 2.54, price2: 2.31, price3: 1.96 },
  { id: 170, name: 'Capacitor de 7.5 mf 370-440v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca034.jpg'], priceBase: 3, price1: 2.54, price2: 2.31, price3: 1.97 },
  { id: 171, name: 'Capacitor de 8 mf 450v cuadrado', desc: '', categories: ['capacitores'], images: ['img/productos/ca035.jpg'], priceBase: 2.5, price1: 2.15, price2: 1.98, price3: 1.72 },
  { id: 172, name: 'Capacitor de Arranque 108-130 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca084.jpg'], priceBase: 4.5, price1: 3.93, price2: 3.64, price3: 3.21 },
  { id: 173, name: 'Capacitor de Arranque 1200 mf 450V metalico', desc: '', categories: ['capacitores'], images: ['img/productos/ca116.jpg'], priceBase: 15, price1: 13.05, price2: 12.08, price3: 10.62 },
  { id: 174, name: 'Capacitor de Arranque 124-149 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca085.jpg'], priceBase: 5, price1: 4.35, price2: 4.02, price3: 3.54 },
  { id: 175, name: 'Capacitor de Arranque 130-156 mf 330v', desc: '', categories: ['capacitores'], images: ['img/productos/ca087.jpg'], priceBase: 6, price1: 5.22, price2: 4.83, price3: 4.25 },
  { id: 176, name: 'Capacitor de Arranque 145-174 mf 330v', desc: '', categories: ['capacitores'], images: ['img/productos/ca089.jpg'], priceBase: 8, price1: 7, price2: 6.51, price3: 5.76 },
  { id: 177, name: 'Capacitor de Arranque 145-175 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca088.jpg'], priceBase: 8, price1: 6.75, price2: 6.12, price3: 5.18 },
  /*CA-091*/{ id: 178, name: 'Capacitor de Arranque 161-193 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca090.jpg'], priceBase: 8, price1: 6.76, price2: 6.14, price3: 5.21 },
  /*CA-090*/{ id: 179, name: 'Capacitor de Arranque 161-193 mf 330v', desc: '', categories: ['capacitores'], images: ['img/productos/ca090.jpg'], priceBase: 8, price1: 7.05, price2: 6.58, price3: 5.87 },
  { id: 180, name: 'Capacitor de Arranque 189-227 mf 330v', desc: '', categories: ['capacitores'], images: ['img/productos/ca094.jpg'], priceBase: 8, price1: 6.96, price2: 6.44, price3: 5.66 },
  { id: 181, name: 'Capacitor de Arranque 216-259 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca095.jpg'], priceBase: 9, price1: 7.57, price2: 6.86, price3: 5.79 },
  { id: 182, name: 'Capacitor de Arranque 216-259 mf 330v', desc: '', categories: ['capacitores'], images: ['img/productos/ca096.jpg'], priceBase: 9, price1: 8.09, price2: 7.64, price3: 6.96 },
  { id: 183, name: 'Capacitor de Arranque 230-280 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca097.jpg'], priceBase: 9, price1: 7.64, price2: 6.96, price3: 5.94 },
  { id: 184, name: 'Capacitor de Arranque 233-280 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca098.jpg'], priceBase: 9, price1: 7.62, price2: 6.93, price3: 5.9 },
  { id: 185, name: 'Capacitor de Arranque 243-292 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca099.jpg'], priceBase: 9, price1: 7.72, price2: 7.08, price3: 6.13 },
  { id: 186, name: 'Capacitor de Arranque 270-324 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca100.jpg'], priceBase: 9, price1: 7.76, price2: 7.14, price3: 6.21 },
  { id: 187, name: 'Capacitor de Arranque 270-324 mf 330v', desc: '', categories: ['capacitores'], images: ['img/productos/ca101.jpg'], priceBase: 9, price1: 7.92, price2: 7.37, price3: 6.56 },
  { id: 188, name: 'Capacitor de Arranque 340-408 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca103.jpg'], priceBase: 8, price1: 7.01, price2: 6.52, price3: 5.78 },
  { id: 189, name: 'Capacitor de Arranque 378-454 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca104.jpg'], priceBase: 9.5, price1: 8.23, price2: 7.59, price3: 6.64 },
  { id: 190, name: 'Capacitor de Arranque 400 mf 450V metalico', desc: '', categories: ['capacitores'], images: ['img/productos/ca105.jpg'], priceBase: 12, price1: 10.31, price2: 9.46, price3: 8.19 },
  { id: 191, name: 'Capacitor de Arranque 400-480 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca106.jpg'], priceBase: 10, price1: 8.6, price2: 7.9, price3: 6.85 },
  { id: 192, name: 'Capacitor de Arranque 569-708 mf 250v', desc: '', categories: ['capacitores'], images: ['img/productos/ca108.jpg'], priceBase: 13, price1: 11.37, price2: 10.56, price3: 9.34 },
  { id: 193, name: 'Capacitor de Arranque 700 mf 450V metalico', desc: '', categories: ['capacitores'], images: ['img/productos/ca112.jpg'], priceBase: 12, price1: 10.46, price2: 9.69, price3: 8.53 },
  { id: 194, name: 'Capacitor de Arranque 700-800 mf 250v', desc: '', categories: ['capacitores'], images: ['img/productos/ca110.jpg'], priceBase: 14, price1: 12.52, price2: 11.77, price3: 10.66 },
  { id: 195, name: 'Capacitor de Arranque 700µF 250v', desc: '', categories: ['capacitores'], images: ['img/productos/ca111.jpg'], priceBase: 12, price1: 10.51, price2: 9.76, price3: 8.64 },
  { id: 196, name: 'Capacitor de Arranque 88 -106 mf 220v', desc: '', categories: ['capacitores'], images: ['img/productos/ca083.jpg'], priceBase: 4.5, price1: 3.91, price2: 3.61, price3: 3.17 },
  { id: 197, name: 'Capacitor de Arranque 88 mf 110v', desc: '', categories: ['capacitores'], images: ['img/productos/ca0805.jpg'], priceBase: 6, price1: 5.16, price2: 4.74, price3: 4.11 },
  { id: 198, name: 'Capacitor de Arranque Blanco 1000 µF 250v', desc: '', categories: ['capacitores'], images: ['img/productos/ca115.jpg'], priceBase: 12, price1: 10.46, price2: 9.69, price3: 8.54 },
  { id: 199, name: 'Capacitor de Arranque Blanco 1000 µF 250v', desc: '', categories: ['capacitores'], images: ['img/productos/ca115.jpg'], priceBase: 12, price1: 10.46, price2: 9.69, price3: 8.54 },
  { id: 200, name: 'Capacitor de Arranque Gris 1000 µF 250v-450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca114.jpg'], priceBase: 16, price1: 13.79, price2: 12.68, price3: 11.02 },
  { id: 201, name: 'Capacitor de marcha 100 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca079.jpg'], priceBase: 12, price1: 10.6, price2: 9.9, price3: 8.85 },
  { id: 202, name: 'Capacitor de marcha 20 mf 450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca050.jpg'], priceBase: 6, price1: 5.22, price2: 4.84, price3: 4.25 },
  { id: 203, name: 'Capacitor de marcha 20+5 mf 450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca051.jpg'], priceBase: 7, price1: 5.91, price2: 5.37, price3: 4.55 },
  { id: 204, name: 'Capacitor de marcha 25 mf 450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca052.jpg'], priceBase: 6, price1: 5.08, price2: 4.63, price3: 3.94 },
  { id: 205, name: 'Capacitor de marcha 30 mf 370/440v', desc: '', categories: ['capacitores'], images: ['img/productos/ca055.jpg'], priceBase: 7, price1: 5.97, price2: 5.46, price3: 4.69 },
  { id: 206, name: 'Capacitor de marcha 30+3 mf 370/440v', desc: '', categories: ['capacitores'], images: ['img/productos/ca056.jpg'], priceBase: 7, price1: 5.93, price2: 5.4, price3: 4.6 },
  { id: 207, name: 'Capacitor de marcha 30+5 mf 370/440v', desc: '', categories: ['capacitores'], images: ['img/productos/ca058.jpg'], priceBase: 8, price1: 6.77, price2: 6.16, price3: 5.23 },
  { id: 208, name: 'Capacitor de marcha 35 mf 370/440v', desc: '', categories: ['capacitores'], images: ['img/productos/ca060.jpg'], priceBase: 7, price1: 6.03, price2: 5.55, price3: 4.82 },
  { id: 209, name: 'Capacitor de marcha 35+5 mf 370/440v', desc: '', categories: ['capacitores'], images: ['img/productos/ca061.jpg'], priceBase: 7, price1: 6.01, price2: 5.51, price3: 4.77 },
  { id: 210, name: 'Capacitor de marcha 40 mf 370/440v', desc: '', categories: ['capacitores'], images: ['img/productos/ca062.jpg'], priceBase: 7.5, price1: 6.49, price2: 5.99, price3: 5.24 },
  { id: 211, name: 'Capacitor de marcha 40+5 mf 370/440v', desc: '', categories: ['capacitores'], images: ['img/productos/ca063.jpg'], priceBase: 7, price1: 6.03, price2: 5.55, price3: 4.82 },
  { id: 212, name: 'Capacitor de marcha 45 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca064.jpg'], priceBase: 7, price1: 6.11, price2: 5.66, price3: 4.99 },
  { id: 213, name: 'Capacitor de marcha 45+5 mf 370/ 450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca065.jpg'], priceBase: 8, price1: 6.85, price2: 6.27, price3: 5.41 },
  { id: 214, name: 'Capacitor de marcha 50 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca066.jpg'], priceBase: 8, price1: 6.83, price2: 6.24, price3: 5.37 },
  { id: 215, name: 'Capacitor de marcha 50+5 mf 450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca068.jpg'], priceBase: 10, price1: 8.71, price2: 8.07, price3: 7.11 },
  { id: 216, name: 'Capacitor de marcha 55+5 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca070.jpg'], priceBase: 9, price1: 7.76, price2: 7.15, price3: 6.22 },
  { id: 217, name: 'Capacitor de marcha 55mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca069.jpg'], priceBase: 10, price1: 8.55, price2: 7.82, price3: 6.73 },
  { id: 218, name: 'Capacitor de marcha 60 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca072.jpg'], priceBase: 9, price1: 7.77, price2: 7.16, price3: 6.24 },
  { id: 219, name: 'Capacitor de marcha 65 mf 450v 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca073.jpg'], priceBase: 11, price1: 9.53, price2: 8.8, price3: 7.7 },
  /*CA-074*/{ id: 220, name: 'Capacitor de marcha 65+5 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca074.jpg'], priceBase: 13, price1: 11.08, price2: 10.12, price3: 8.68 },
  { id: 221, name: 'Capacitor de marcha 70 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca075.jpg'], priceBase: 10, price1: 8.62, price2: 7.94, price3: 6.9 },
  { id: 222, name: 'Capacitor de marcha 80 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca076.jpg'], priceBase: 10, price1: 8.74, price2: 8.11, price3: 7.16 },
  { id: 223, name: 'Capacitor de marcha 80+5mf 440/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca077.jpg'], priceBase: 12, price1: 10.52, price2: 9.79, price3: 8.68 },
  { id: 224, name: 'Capacitor de marcha 90 mf 370/450v', desc: '', categories: ['capacitores'], images: ['img/productos/ca078.jpg'], priceBase: 12, price1: 10.38, price2: 9.57, price3: 8.35 },
  { id: 225, name: 'Capacitor Microwave 0,75 mf 2100v', desc: '', categories: ['capacitores'], images: ['img/productos/ca118.jpg'], priceBase: 4.5, price1: 4.05, price2: 3.82, price3: 3.48 },
  { id: 226, name: 'Capacitor Microwave 0,75 mf 2100v', desc: '', categories: ['capacitores'], images: ['img/productos/ca118.jpg'], priceBase: 4.5, price1: 4.05, price2: 3.82, price3: 3.48 },
  { id: 227, name: 'Capacitor Microwave 0,80 mf 2100v', desc: '', categories: ['capacitores'], images: ['img/productos/ca119.jpg'], priceBase: 4.5, price1: 4.07, price2: 3.85, price3: 3.52 },
  { id: 228, name: 'Capacitor Microwave 0,80 mf 2100v', desc: '', categories: ['capacitores'], images: ['img/productos/ca119.jpg'], priceBase: 4.5, price1: 4.07, price2: 3.85, price3: 3.52 },
  { id: 229, name: 'Capacitor Microwave 0,85 mf 2100v', desc: '', categories: ['capacitores'], images: ['img/productos/ca120.jpg'], priceBase: 4.5, price1: 4.1, price2: 3.9, price3: 3.6 },
  { id: 230, name: 'Capacitor Microwave mf 2100v DCM', desc: '', categories: ['capacitores'], images: ['img/productos/ca117.jpg'], priceBase: 4, price1: 3.81, price2: 3.72, price3: 3.58 },
  { id: 231, name: 'Capacitor Microwave mf 2100v DCM', desc: '', categories: ['capacitores'], images: ['img/productos/ca117.jpg'], priceBase: 4, price1: 3.81, price2: 3.72, price3: 3.58 },
  /*CA-040*/{ id: 232, name: 'Capacitor plastico Bomba de agua 10 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca040.jpg'], priceBase: 3.5, price1: 2.99, price2: 2.73, price3: 2.35 },
  { id: 233, name: 'Capacitor plastico Bomba de agua 14 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca0412.jpg'], priceBase: 3.5, price1: 3.02, price2: 2.78, price3: 2.42 },
  { id: 234, name: 'Capacitor plastico Bomba de agua 15 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca0413.jpg'], priceBase: 4, price1: 3.43, price2: 3.15, price3: 2.73 },
  { id: 235, name: 'Capacitor plastico Bomba de agua 16 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca042.jpg'], priceBase: 4, price1: 3.42, price2: 3.13, price3: 2.7 },
  { id: 236, name: 'Capacitor plastico Bomba de agua 18 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca043.jpg'], priceBase: 5, price1: 4.23, price2: 3.85, price3: 3.28 },
  { id: 237, name: 'Capacitor plastico Bomba de agua 25 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca045.jpg'], priceBase: 5, price1: 4.25, price2: 3.87, price3: 3.31 },
  { id: 238, name: 'Capacitor plastico Bomba de agua 30 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca046.jpg'], priceBase: 5, price1: 4.29, price2: 3.94, price3: 3.41 },
  { id: 239, name: 'Capacitor plastico Bomba de agua 35 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca047.jpg'], priceBase: 5, price1: 4.3, price2: 3.96, price3: 3.43 },
  { id: 240, name: 'Capacitor plastico Bomba de agua 40 µF 400v', desc: '', categories: ['capacitores'], images: ['img/productos/ca048.jpg'], priceBase: 5, price1: 4.34, price2: 4.01, price3: 3.51 },
  { id: 241, name: 'Capilar 0,80 3m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca123.jpg'], priceBase: 4, price1: 3.54, price2: 3.31, price3: 2.97 },
  { id: 242, name: 'Capilar 0,80 3m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca123.jpg'], priceBase: 4, price1: 3.54, price2: 3.31, price3: 2.97 },
  { id: 243, name: 'Capilar 0,85 3m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca124.jpg'], priceBase: 4.5, price1: 3.95, price2: 3.67, price3: 3.26 },
  { id: 244, name: 'Capilar 0,85 3m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca124.jpg'], priceBase: 4.5, price1: 3.95, price2: 3.67, price3: 3.26 },
  { id: 245, name: 'Capilar 0.054"x 0.106"x 1m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca126.jpg'], priceBase: 1.5, price1: 1.33, price2: 1.24, price3: 1.11 },
  /*CA-126*/{ id: 246, name: 'Capilar 0.054"x 0.106"x 1m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca126.jpg'], priceBase: 1.5, price1: 1.33, price2: 1.24, price3: 1.11 },
  /*CA-127*/{ id: 247, name: 'Capilar 0.064"x 0.125"x 1m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca127.jpg'], priceBase: 2, price1: 1.79, price2: 1.68, price3: 1.52 },
  /*CA-128*/{ id: 248, name: 'Capilar 0.075x0.1250x0.0250 x metro', desc: '', categories: ['refrigeracion'], images: ['img/productos/ca128.jpg'], priceBase: 2.50, price1: 2.24, price2: 2.11, price3: 1.92 },
  { id: 249, name: 'Cargador de Batería Multifuncional de lithium', desc: '', categories: ['electricas'], images: ['img/productos/ca129.jpg'], priceBase: 25, price1: 23.54, price2: 22.81, price3: 21.72 },
  { id: 250, name: 'Cargador telescópico para vehículos 4 en 1', desc: '', categories: [''], images: ['img/productos/ca1291.jpg'], priceBase: 20, price1: 18.1, price2: 17.16, price3: 15.74 },
  { id: 251, name: 'Casco para soldar oscurecimiento automatico color negro (439008)', desc: '', categories: ['herramientas'], images: ['img/productos/ca135.jpg'], priceBase: 25, price1: 22.24, price2: 20.87, price3: 18.8 },
  { id: 252, name: 'Casco para soldar oscurecimiento automatico con diseño (439007)', desc: '', categories: ['herramientas'], images: ['img/productos/ca134.jpg'], priceBase: 28, price1: 25.47, price2: 24.21, price3: 22.31 },
  { id: 253, name: 'Cautin con Estaño 120v 30w', desc: '', categories: ['electricas','herramientas'], images: ['img/productos/ca132.jpg'], priceBase: 7, price1: 6.27, price2: 5.9, price3: 5.35 },
  { id: 254, name: 'Cautin con Estaño 120v 60w', desc: '', categories: ['electricas','herramientas'], images: ['img/productos/ca133.jpg'], priceBase: 8, price1: 7.16, price2: 6.74, price3: 6.11 },
  { id: 255, name: 'Centralita EK 3030 220v 2 sensores', desc: '', categories: ['refrigeracion'], images: ['img/productos/ce002.jpg'], priceBase: 40, price1: 36.79, price2: 35.19, price3: 32.78 },
  { id: 256, name: 'Cepillo circular 150 mm X 32mm (6"/150 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/ce003.jpg'], priceBase: 8, price1: 7.36, price2: 7.04, price3: 6.56 },
  { id: 257, name: 'Cepillo circular 200 mm X 32 mm (8"/200)', desc: '', categories: ['herramientas'], images: ['img/productos/ce004.jpg'], priceBase: 12, price1: 10.93, price2: 10.4, price3: 9.6 },
  { id: 258, name: 'Cepillo de alambre 10"/250mm C-410101', desc: '', categories: ['herramientas'], images: ['img/productos/ce005.jpg'], priceBase: 2, price1: 1.74, price2: 1.62, price3: 1.42 },
  /*CE-007*/{ id: 259, name: 'Cepillo de Alambre 4x18', desc: '', categories: ['herramientas'], images: ['img/productos/ce007.jpg'], priceBase: 3, price1: 2.68, price2: 2.51, price3: 2.27 },
  /*CE-008*/{ id: 260, name: 'Cepillo de Alambre 9x20', desc: '', categories: ['herramientas'], images: ['img/productos/ce008.jpg'], priceBase: 6, price1: 5.47, price2: 5.21, price3: 4.81 },
  { id: 261, name: 'Cepillo de Alambre Circular 6 "(150mm x 22.23 x 12.7)', desc: '', categories: ['herramientas'], images: ['img/productos/ce009.jpg'], priceBase: 6, price1: 5.43, price2: 5.14, price3: 4.71 },
  { id: 262, name: 'Cepillo de Alambre Circular Plano torcido 150mm x 22mm', desc: '', categories: ['herramientas'], images: ['img/productos/ce012.jpg'], priceBase: 10, price1: 8.99, price2: 8.49, price3: 7.73 },
  { id: 263, name: 'Cepillo de Alambre Entorchado Tipo Copa 3"x 5/8', desc: '', categories: ['herramientas'], images: ['img/productos/ce013.jpg'], priceBase: 5, price1: 4.46, price2: 4.19, price3: 3.79 },
  { id: 264, name: 'Cepillo de Alambre Entorchado Tipo Copa 4"x 5/8', desc: '', categories: ['herramientas'], images: ['img/productos/ce014.jpg'], priceBase: 8, price1: 7.16, price2: 6.74, price3: 6.11 },
  { id: 265, name: 'Cepillo de alambre para taladro con vástago 2-1/2"(63mm)', desc: '', categories: ['herramientas'], images: ['img/productos/ce017.jpg'], priceBase: 3, price1: 2.65, price2: 2.48, price3: 2.22 },
  { id: 266, name: 'Cepillo de alambre para taladro con vástago 3"(75mm)', desc: '', categories: ['herramientas'], images: ['img/productos/ce018.jpg'], priceBase: 3, price1: 2.68, price2: 2.52, price3: 2.28 },
  { id: 267, name: 'Cepillo de Alambre tipo Copa 3"x 5/8', desc: '', categories: ['herramientas'], images: ['img/productos/ce019.jpg'], priceBase: 4.2, price1: 3.77, price2: 3.55, price3: 3.22 },
  { id: 268, name: 'Cepillo de Alambre tipo Copa 4"x 5/8', desc: '', categories: ['herramientas'], images: ['img/productos/ce020.jpg'], priceBase: 5, price1: 4.58, price2: 4.36, price3: 4.04 },
  { id: 269, name: 'Cerradura para gavetas (19x22 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/ce021.jpg'], priceBase: 4, price1: 3.53, price2: 3.3, price3: 2.95 },
  { id: 270, name: 'Cerradura para gavetas (19x32 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/ce021.jpg'], priceBase: 4, price1: 3.56, price2: 3.34, price3: 3.01 },
  { id: 271, name: 'Cerradura univeral para puerta de refriferador', desc: '', categories: ['herramientas'], images: ['img/productos/ce023.jpg'], priceBase: 1.5, price1: 1.33, price2: 1.25, price3: 1.13 },
  { id: 272, name: 'Cierre para Puerta de Cristal', desc: '', categories: ['herramientas'], images: ['img/productos/ci001.jpg'], priceBase: 4, price1: 3.62, price2: 3.43, price3: 3.14 },
  { id: 273, name: 'Cinta americana 2x50 mediana gris', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci003.jpg'], priceBase: 7, price1: 6.28, price2: 5.93, price3: 5.39 },
  { id: 274, name: 'Cinta Armaflex 2 x 1/8 x 10 m Cowp', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci005.jpg'], priceBase: 7, price1: 6.22, price2: 5.84, price3: 5.25 },
  { id: 275, name: 'Cinta de teflón 10m X 12mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci006.jpg'], priceBase: 0.4, price1: 0.36, price2: 0.34, price3: 0.31 },
  { id: 276, name: 'Cinta Gris para ducto 3x60 YDS -0.17mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci007.jpg'], priceBase: 9, price1: 8.17, price2: 7.76, price3: 7.14 },
  { id: 277, name: 'Cinta metálica 16m x 48 mm hoteche 438402', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci008.jpg'], priceBase: 3, price1: 2.53, price2: 2.3, price3: 1.95 },
  { id: 278, name: 'Cinta metálica 24m x 48 mm hoteche 438401', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci009.jpg'], priceBase: 4, price1: 3.56, price2: 3.34, price3: 3.01 },
  { id: 279, name: 'Cinta Metalica 2x50 yds-0,03 mm Cowplandt', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci011.jpg'], priceBase: 7.5, price1: 6.75, price2: 6.38, price3: 5.81 },
  { id: 280, name: 'Cinta Metálica 5cm x 25m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci017.jpg'], priceBase: 6, price1: 5.24, price2: 4.87, price3: 4.3 },
  /*CI-015*/{ id: 281, name: 'Cinta Metálica 5cm x 50m de largo Mediana', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci015.jpg'], priceBase: 6, price1: 5.34, price2: 5.01, price3: 4.52 },
  /*CI-018*/{ id: 282, name: 'Cinta métrica 10m X 25 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ci018.jpg'], priceBase: 10, price1: 9.05, price2: 8.57, price3: 7.86 },
  { id: 283, name: 'Cinta PRO negra 2x60 yds-0,23 mm Cowplandt', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci021.jpg'], priceBase: 10, price1: 8.78, price2: 8.16, price3: 7.24 },
  { id: 284, name: 'Cinta PRO PVC Tape Split con Adhesivo', desc: '', categories: ['electricidad'], images: ['img/productos/ci022.jpg'], priceBase: 3, price1: 2.62, price2: 2.42, price3: 2.14 },
  { id: 285, name: 'Cinta/Hule crema para ducto', desc: '', categories: ['refrigeracion'], images: ['img/productos/ci023.jpg'], priceBase: 2.5, price1: 2.12, price2: 1.93, price3: 1.65 },
  { id: 286, name: 'Cinturón de soporte lumbar 20 x 108 cm (Talla L)', desc: '', categories: [''], images: ['img/productos/ci024.jpg'], priceBase: 15, price1: 13.29, price2: 12.43, price3: 11.15 },
  { id: 287, name: 'Cinturón de soporte lumbar 20 x 116 cm (Talla XL)', desc: '', categories: [''], images: ['img/productos/ci025.jpg'], priceBase: 15, price1: 13.42, price2: 12.62, price3: 11.44 },
  { id: 288, name: 'Clavos para Grapadora (2 x10) 1000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/cl002.jpg'], priceBase: 1, price1: 0.91, price2: 0.86, price3: 0.79 },
  { id: 289, name: 'Clavos para Grapadora (2 x10) 5000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/cl003.jpg'], priceBase: 3.5, price1: 3.23, price2: 3.09, price3: 2.88 },
  { id: 290, name: 'Clavos para Grapadora (2 x12) 1000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/cl004.jpg'], priceBase: 1.5, price1: 1.35, price2: 1.27, price3: 1.15 },
  { id: 291, name: 'Clavos para Grapadora (2 x14) 1000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/cl005.jpg'], priceBase: 1.5, price1: 1.34, price2: 1.26, price3: 1.14 },
  { id: 292, name: 'Clavos para Grapadora (2 x15) 5000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/cl006.jpg'], priceBase: 5, price1: 4.58, price2: 4.37, price3: 4.05 },
  { id: 293, name: 'Clavos para Grapadora (2 x20) 5000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/cl007.jpg'], priceBase: 6.4, price1: 5.92, price2: 5.68, price3: 5.32 },
  { id: 294, name: 'Cloche Dig LG 7-13kg Doble Engranaje E/largo TURBODRUM', desc: '', categories: ['herramientas'], images: ['img/productos/cl015.jpg'], priceBase: 80, price1: 70.96, price2: 66.44, price3: 59.65 },
  { id: 295, name: 'Cloche Dig LG Eje cuadrado 25 x10 mm P/31cm 1P', desc: '', categories: ['herramientas'], images: ['img/productos/cl016.jpg'], priceBase: 80, price1: 69.02, price2: 63.53, price3: 55.29 },
  { id: 296, name: 'Cocina de Gas 2 hornillas', desc: '', categories: [''], images: ['img/productos/co001.jpg'], priceBase: 35, price1: 33.11, price2: 32.17, price3: 30.76},
  { id: 297, name: 'Codo de Cobre Soldable 45 º 5/8 "', desc: '', categories: ['refrigeracion'], images: ['img/productos/co003.jpg'], priceBase: 0.9, price1: 0.78, price2: 0.73, price3: 0.64 },
  { id: 298, name: 'Codo de Cobre Soldable 45 º 7/8 "', desc: '', categories: ['refrigeracion'], images: ['img/productos/co003.jpg'], priceBase: 1.85, price1: 1.67, price2: 1.58, price3: 1.44 },
  { id: 299, name: 'Codo de Cobre Soldable 90 º 1/2 "', desc: '', categories: ['refrigeracion'], images: ['img/productos/co005.jpg'], priceBase: 0.7, price1: 0.61, price2: 0.56, price3: 0.49 },
  { id: 300, name: 'Codo de Cobre Soldable 90 º 1/4 "', desc: '', categories: ['refrigeracion'], images: ['img/productos/co005.jpg'], priceBase: 0.3, price1: 0.27, price2: 0.26, price3: 0.23 },
  { id: 301, name: 'Codo de Cobre Soldable 90 º 3/8 "', desc: '', categories: ['refrigeracion'], images: ['img/productos/co005.jpg'], priceBase: 0.4, price1: 0.36, price2: 0.34, price3: 0.31 },
  { id: 302, name: 'Codo de Cobre Soldable 90 º 5/8 "', desc: '', categories: ['refrigeracion'], images: ['img/productos/co005.jpg'], priceBase: 0.9, price1: 0.79, price2: 0.73, price3: 0.65 },
  /*CO-0081*/{ id: 303, name: 'Codo de Cobre Soldable 90 º 7/8 "', desc: '', categories: ['refrigeracion'], images: ['img/productos/co005.jpg'], priceBase: 1.5, price1: 1.34, price2: 1.26, price3: 1.14 },
  /*CO-016*/{ id: 304, name: 'Compresor 220v 1 hp LG R410', desc: '', categories: ['compresor'], images: ['img/productos/co016.png'], priceBase: 140, price1: 132.13, price2: 128.19, price3: 122.29 },
  /*CO-018*/{ id: 305, name: 'Compresor 220v 1 T -Rechi Precision R410', desc: '', categories: ['compresor'], images: ['img/productos/co018.jpg'], priceBase: 135, price1: 128, price2: 124.50, price3: 119.25 },
  /*CO-018*/{ id: 306, name: 'Compresor 220v 1 T -Rechi Precision R410', desc: '', categories: ['compresor'], images: ['img/productos/co018.jpg'], priceBase: 135, price1: 128, price2: 124.50, price3: 119.25 },
  { id: 307, name: 'Compresor R134 110v 1/3 hp Cowplandt 110v', desc: '', categories: ['compresor'], images: ['img/productos/co025.jpg'], priceBase: 160, price1: 142.5, price2: 133.76, price3: 120.63 },
  { id: 308, name: 'Compresor R134 110v 1/3 hp SECOP (Danfoss)', desc: '', categories: ['compresor'], images: ['img/productos/co0261.jpg'], priceBase: 170, price1: 170, price2: 170, price3: 170 },
  /*CO-028*/{ id: 309, name: 'Compresor R134 110v 1/4 hp LG', desc: '', categories: ['compresor'], images: ['img/productos/co028.jpg'], priceBase: 145, price1: 132.30, price2: 125.95, price3: 116.43 },
  /*CO-029*/{ id: 310, name: 'Compresor R134 110v 1/4 hp SECOP (Danfoss)', desc: '', categories: ['compresor'], images: ['img/productos/co029.jpg'], priceBase: 150, price1: 138, price2: 132, price3: 123 },
  /*CO-030*/{ id: 311, name: 'Compresor R134 110v 1/5 hp Cowplandt', desc: '', categories: ['compresor'], images: ['img/productos/co030.jpg'], priceBase: 120, price1: 106.62, price2: 99.92, price3: 89.88 },
  /*CO-031*/{ id: 312, name: 'Compresor R134 110v 1/5 hp LG', desc: '', categories: ['compresor'], images: ['img/productos/co031.jpg'], priceBase: 120, price1: 106.67, price2: 100, price3: 90 },
  /*CO-033*/{ id: 313, name: 'Compresor R134 110v 1/5-1/6 hp Cowplandt', desc: '', categories: ['compresor'], images: ['img/productos/co033.jpg'], priceBase: 110, price1: 98.75, price2: 93.13, price3: 84.69 },
  /*CO-034*/{ id: 314, name: 'Compresor R134 110v 1/6 hp Cowplandt', desc: '', categories: ['compresor'], images: ['img/productos/co034.jpg'], priceBase: 110, price1: 97.85, price2: 91.77, price3: 82.65 },
  /*CO-035*/{ id: 315, name: 'Compresor R134 110v 1/6 hp LG', desc: '', categories: ['compresor'], images: ['img/productos/co034.jpg'], priceBase: 115, price1: 102, price2: 95.50, price3: 85.75 },
  /*CO-043*/{ id: 316, name: 'Compresor R134 220v 1/3 hp Tecumseh Refrigeración', desc: '', categories: ['compresor'], images: ['img/productos/co043.jpg'], priceBase: 170, price1: 158, price2: 152, price3: 143 },
  { id: 317, name: 'Compresor R134 220v 1/4 hp SECOP (Danfoss)', desc: '', categories: ['compresor'], images: ['img/productos/co0441.jpg'], priceBase: 160, price1: 144, price2: 136, price3: 124 },
  { id: 318, name: 'Compresor R600 110V 1/4 Cowplandt', desc: '', categories: ['compresor'], images: ['img/productos/co0295.jpg'], priceBase: 130, price1: 116.09, price2: 109.14, price3: 98.7 },
  { id: 319, name: 'Compresor R600 110V 1/5 Cowplandt', desc: '', categories: ['compresor'], images: ['img/productos/co0325.jpg'], priceBase: 110, price1: 98.43, price2: 92.64, price3: 83.96 },
  { id: 320, name: 'Compresor R600 110V 1/6 Cowplandt', desc: '', categories: ['compresor'], images: ['img/productos/co0365.jpg'], priceBase: 105, price1: 93.74, price2: 88.1, price3: 79.65 },
  { id: 321, name: 'Compresor R600 110V 1/8 Cowplandt', desc: '', categories: ['compresor'], images: ['img/productos/co0395.jpg'], priceBase: 95, price1: 84.89, price2: 79.83, price3: 72.25 },
  { id: 322, name: 'Condensador/Parrilla 6 vueltas (60 x 43.5 cm)', desc: '', categories: ['refrigeracion'], images: ['img/productos/co049.jpg'], priceBase: 22, price1: 18.47, price2: 16.7, price3: 14.05 },
  { id: 323, name: 'Condensador/Parrilla 7 vueltas (70 x 43.5 cm)', desc: '', categories: ['refrigeracion'], images: ['img/productos/co050.jpg'], priceBase: 25, price1: 21.04, price2: 19.06, price3: 16.09 },
  /*CO-051*/{ id: 324, name: 'Condensador/Parrilla 8 vueltas (80 x 43.5 cm)', desc: '', categories: ['refrigeracion'], images: ['img/productos/co051.jpg'], priceBase: 28, price1: 23.42, price2: 21.13, price3: 17.69 },
  /*CO-052*/{ id: 325, name: 'Condensador/Parrilla 9 vueltas (90 x 43.5 cm)', desc: '', categories: ['refrigeracion'], images: ['img/productos/co052.jpg'], priceBase: 30, price1: 25.17, price2: 22.76, price3: 19.14 },
  { id: 326, name: 'Condensador/Parrilla de 10 vueltas 100 x 43,5 cm', desc: '', categories: ['refrigeracion'], images: ['img/productos/co054.jpg'], priceBase: 32, price1: 26.66, price2: 23.99, price3: 19.99 },
  { id: 327, name: 'Condensador/Parrilla de 11 vueltas (110 x43.5 cm)', desc: '', categories: ['refrigeracion'], images: ['img/productos/co055.jpg'], priceBase: 35, price1: 29.13, price2: 26.2, price3: 21.8 },
  { id: 328, name: 'Condensador/Parrilla de 12 vueltas (120 x43,5 cm)', desc: '', categories: ['refrigeracion'], images: ['img/productos/co057.jpg'], priceBase: 38, price1: 31.66, price2: 28.49, price3: 23.74 },
  { id: 329, name: 'Condensador/Parrilla de 12 vueltas 120 x43,5 cm', desc: '', categories: ['refrigeracion'], images: ['img/productos/co057.jpg'], priceBase: 38, price1: 31.66, price2: 28.49, price3: 23.74 },
  /*CO-058*/{ id: 330, name: 'Condensador/Parrilla de 13 vueltas 130 x43,5cm', desc: '', categories: ['refrigeracion'], images: ['img/productos/co058.jpg'], priceBase: 40, price1: 33.40, price2: 30.10, price3: 25.14 },
  /*CO-062*/{ id: 331, name: 'Condensador/Parrilla tiro Forzado 1/6', desc: '', categories: ['refrigeracion'], images: ['img/productos/co062.jpg'], priceBase: 18, price1: 15.57, price2: 14.35, price3: 12.53 },
  { id: 332, name: 'Conector de manguera de cocina de gas 1.1 cm', desc: '', categories: ['herramientas'], images: ['img/productos/co063.jpg'], priceBase: 2.5, price1: 2.32, price2: 2.22, price3: 2.09 },
  { id: 333, name: 'Conectores MC4 (pareja)', desc: '', categories: ['solar'], images: ['img/productos/conector mc4.jpg'], priceBase: 2.5, price1: 2.15, price2: 1.97, price3: 1.71 },
  { id: 334, name: 'Conectores para paneles solares tipo Y MC4 con cable', desc: '', categories: ['solar'], images: ['img/productos/mc4 y con cable.jpg'], priceBase: 15, price1: 12.96, price2: 11.95, price3: 10.42 },
  /*CO-0633*/{ id: 335, name: 'Conectores para paneles solares tipo Y MC4 Rígidos', desc: '', categories: ['solar'], images: ['img/productos/co0633.jpg'], priceBase: 15, price1: 12.95, price2: 11.92, price3: 10.38 },
  { id: 336, name: 'Conectores Xt60I-F (1 pieza) marca Amass', desc: '', categories: ['solar','electricas'], images: ['img/productos/co0635.jpg'], priceBase: 5, price1: 4.37, price2: 4.05, price3: 3.58 },
  /*CO-0634*/{ id: 337, name: 'Conectores Xt60I-F (5 piezas) marca Amass', desc: '', categories: ['solar'], images: ['img/productos/co0634.jpg'], priceBase: 20, price1: 17.22, price2: 15.82, price3: 13.73 },
  /*CO-066*/{ id: 338, name: 'Contactor Magnético 2 polos 120v 40a', desc: '', categories: ['herramientas'], images: ['img/productos/co066.jpg'], priceBase: 12, price1: 10.63, price2: 9.94, price3: 8.91 },
  /*co-069*/{ id: 339, name: 'Contactor Magnético 2 polos 24v 30a', desc: '', categories: ['herramientas'], images: ['img/productos/co069.jpg'], priceBase: 9, price1: 8.10, price2: 7.65, price3: 6.97 },
  { id: 340, name: 'Contactor Magnético 3 Polos 220v 75A', desc: '', categories: ['electricidad','refrigeracion','herramientas'], images: ['img/productos/co0752.jpg'], priceBase: 55, price1: 49.54, price2: 46.81, price3: 42.72 },
  /*CO-074*/{ id: 341, name: 'Contactor Magnético 3 polos 240v 40a', desc: '', categories: ['herramientas'], images: ['img/productos/co074.jpg'], priceBase: 14, price1: 12.47, price2: 11.71, price3: 10.56 },
  /*CO-075*/{ id: 342, name: 'Contactor Magnético 3 Polos 24v 50A', desc: '', categories: ['herramientas'], images: ['img/productos/co075.jpg'], priceBase: 18, price1: 16.43, price2: 15.65, price3: 14.47 },
  { id: 343, name: 'Controlador de carga solar MPPT 30A ,1200 W Input 12 60 V Carga:48,60,72', desc: '', categories: ['solar'], images: ['img/productos/mppt.png'], priceBase: 110, price1: 98.75, price2: 93.13, price3: 84.69 },
  { id: 344, name: 'Controlador de carga solar MPPT PowMr 35A para conexión en paralelo 12/24V', desc: '', categories: ['electricidad','solar'], images: ['img/productos/co0766.jpg'], priceBase: 90, price1: 90, price2: 90, price3: 90 },
  { id: 345, name: 'Controlador de carga solar MPPT PowMr 45A para conexión en paralelo 12/24V', desc: '', categories: ['electricidad','solar'], images: ['img/productos/co0767.jpg'], priceBase: 100, price1: 100, price2: 100, price3: 100 },
  { id: 346, name: 'Controlador de Temperatura Dual STC-3008 Digital 110-220v 2 sensores', desc: '', categories: ['refrigeracion'], images: ['img/productos/co077.jpg'], priceBase: 30, price1: 25.34, price2: 23.01, price3: 19.51 },
  { id: 347, name: 'Controlador de Temperatura STC-1000 Digital 110-220v 1 sensor', desc: '', categories: ['refrigeracion'], images: ['img/productos/co079.jpg'], priceBase: 30, price1: 25.12, price2: 22.68, price3: 19.02 },
  { id: 348, name: 'Controlador de Temperatura STC-3028 Digital 110-220v', desc: '', categories: ['refrigeracion'], images: ['img/productos/co0795.jpg'], priceBase: 30, price1: 26.12, price2: 24.19, price3: 21.28 },
  /*CO-080*/{ id: 349, name: 'Controlador de Temperatura STC-3028 Digital 12v', desc: '', categories: ['refrigeracion'], images: ['img/productos/co080.jpg','img/productos/co080-1.jpg'], priceBase: 30, price1: 26.01, price2: 24.02, price3: 21.03 },
  /*CO-081*/{ id: 350, name: 'Controlador Digital (Centralita)', desc: '', categories: ['refrigeracion'], images: ['img/productos/co081.jpg'], priceBase: 40, price1: 35.53, price2: 33.29, price3: 29.94 },
  /*CO-082*/{ id: 351, name: 'Controlador Digital CP-3030 110V Cowp', desc: '', categories: ['refrigeracion'], images: ['img/productos/co082.jpg'], priceBase: 40, price1: 35.10, price2: 32.66, price3: 28.98 },
  { id: 352, name: 'Corta Tubo 3-22 mm hoteche', desc: '', categories: ['refrigeracion'], images: ['img/productos/co0891.jpg'], priceBase: 8, price1: 6.89, price2: 6.33, price3: 5.49 },
  /*CO-085*/{ id: 353, name: 'Corta Tubo capilar', desc: '', categories: ['refrigeracion','herramientas'], images: ['img/productos/co085.jpg'], priceBase: 6, price1: 5.26, price2: 4.89, price3: 4.33 },
  { id: 354, name: 'Corta tubo CTP-127A 1/8 a 5/8 Cowplandt', desc: '', categories: ['refrigeracion'], images: ['img/productos/CO0892.jpg'], priceBase: 3.5, price1: 3.1, price2: 2.9, price3: 2.59 },
  /*CO-086*/{ id: 355, name: 'Corta Tubo Grande 1/4 a 1,5/8 CT-312', desc: '', categories: ['refrigeracion','herramientas'], images: ['img/productos/co086.jpg'], priceBase: 11, price1: 9.83, price2: 9.24, price3: 8.36 },
  /*CO-088*/{ id: 356, name: 'Corta tubo Mediano 3/8 a 1-1/8', desc: '', categories: ['refrigeracion','herramientas'], images: ['img/productos/co088.jpg'], priceBase: 6, price1: 5.32, price2: 4.97, price3: 4.46 },
  { id: 357, name: 'Corta Tubo Ratchet Hoteche 3-32 mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/co087.jpg'], priceBase: 10, price1: 8.99, price2: 8.48, price3: 7.72 },
  { id: 358, name: 'Cortador de tubo PVC automatico 63mm', desc: '', categories: ['herramientas'], images: ['img/productos/co090.jpg'], priceBase: 20, price1: 19, price2: 18.5, price3: 17.74 },
  /*CO-092*/{ id: 359, name: 'Cortadora de cristal lubricante 1/8"-5/16" (Diamante para cristal) (423002)', desc: '', categories: ['herramientas'], images: ['img/productos/co092.jpg'], priceBase: 2.50, price1: 2.21, price2: 2.06, price3: 1.84 },
  { id: 360, name: 'Cubierta /Forro tipo C para lavadora Semiautomática 83 x46 x83 cm', desc: '', categories: [''], images: ['img/productos/cu010.jpg'], priceBase: 4, price1: 3.68, price2: 3.53, price3: 3.29 },
  { id: 361, name: 'Cuchilla doble tiro monof 63 amp', desc: '', categories: ['herramientas','electricas'], images: ['img/productos/cuchilla doble tiro monof 63 amp.png'], priceBase: 12, price1: 10.36, price2: 9.53, price3: 8.3 },
  { id: 362, name: 'Cuchilla doble tiro trif 100 amp', desc: '', categories: ['herramientas','electricas'], images: ['img/productos/cuchilla doble tiro trf 100amp.png'], priceBase: 24, price1: 20.71, price2: 19.07, price3: 16.6 },
  { id: 363, name: 'Cuchilla doble tiro trif 63 amp', desc: '', categories: ['herramientas','electricas'], images: ['img/productos/cuchilla doble tiro trif 63 amp.png'], priceBase: 18, price1: 15.49, price2: 14.23, price3: 12.34 },
  { id: 364, name: 'Cuchilla Licuadora Oster', desc: '', categories: ['herramientas'], images: ['img/productos/cu006.jpg'], priceBase: 5, price1: 4.45, price2: 4.18, price3: 3.76 },
  /*CU-007*/{ id: 365, name: 'Cuchilla Retractil 18mm', desc: '', categories: ['herramientas'], images: ['img/productos/cu007.jpg'], priceBase: 4, price1: 3.60, price2: 3.41, price3: 3.11 },
  /*CU-0071*/{ id: 366, name: 'Cuchilla Retractil de Corte 25mm (3 cuchillas repuesto) automático', desc: '', categories: ['herramientas'], images: ['img/productos/cu0071.jpg'], priceBase: 8, price1: 7.27, price2: 6.91, price3: 6.36 },
  /*CU-008*/{ id: 367, name: 'Cuchillas 9mm', desc: '', categories: ['herramientas'], images: ['img/productos/cu008.jpg'], priceBase: 1, price1: 0.90, price2: 0.85, price3: 0.78 },
  /*DA-001*/{ id: 368, name: 'Dado para bujia 1/2"-16 mm', desc: '', categories: ['herramientas'], images: ['img/productos/da001.jpg'], priceBase: 2, price1: 1.80, price2: 1.71, price3: 1.56 },
  { id: 369, name: 'Dado para bujia 1/2"-21 mm', desc: '', categories: ['herramientas'], images: ['img/productos/da006.jpg'], priceBase: 4, price1: 3.62, price2: 3.43, price3: 3.15 },
  /*DA-002*/{ id: 370, name: 'Dado para bujia 1/2"-21 mm', desc: '', categories: ['herramientas'], images: ['img/productos/da002.jpg'], priceBase: 3.50, price1: 3.17, price2: 3, price3: 2.75 },
  /*DA-004*/{ id: 371, name: 'Dado Profundo de 1/2" de 12 mm', desc: '', categories: ['herramientas'], images: ['img/productos/da004.jpg'], priceBase: 3, price1: 2.70, price2: 2.55, price3: 2.33 },
  /*DA-005*/{ id: 372, name: 'Dado Profundo de 1/2" de 16 mm', desc: '', categories: ['herramientas'], images: ['img/productos/da005.jpg'], priceBase: 3, price1: 2.70, price2: 2.55, price3: 2.32 },
  /*DA-007*/{ id: 373, name: 'Dado Profundo de 1/2" de 8mm', desc: '', categories: ['herramientas'], images: ['img/productos/da007.jpg'], priceBase: 3, price1: 2.71, price2: 2.56, price3: 2.34 },
  { id: 374, name: 'Destornillador de Impacto 7 PCS .Q7', desc: '', categories: ['herramientas'], images: ['img/productos/de001.jpg'], priceBase: 16, price1: 14.55, price2: 13.83, price3: 12.74 },
  /*DE-002*/{ id: 375, name: 'Destornillador de Impacto 9 piezas Hoteche (C-251207)', desc: '', categories: ['herramientas'], images: ['img/productos/de002.jpg'], priceBase: 16, price1: 14.42, price2: 13.63, price3: 12.44 },
  { id: 376, name: 'Destornillador PH 2x100mm (241610)', desc: '', categories: ['herramientas'], images: ['img/productos/de006.jpg'], priceBase: 3, price1: 2.61, price2: 2.42, price3: 2.13 },
  { id: 377, name: 'Destornillador PH 2x250mm (241625)', desc: '', categories: ['herramientas'], images: ['img/productos/de0071.jpg'], priceBase: 3.5, price1: 3.1, price2: 2.9, price3: 2.6 },
  { id: 378, name: 'Destornillador PH 2x300mm (241630)', desc: '', categories: ['herramientas'], images: ['img/productos/de008.jpg'], priceBase: 4, price1: 3.51, price2: 3.26, price3: 2.89 },
  { id: 379, name: 'Destornillador PH 2x38 mm (Chico) (241638)', desc: '', categories: ['herramientas'], images: ['img/productos/de009.jpg'], priceBase: 2, price1: 1.74, price2: 1.62, price3: 1.43 },
  { id: 380, name: 'Destornillador PH 3x150mm', desc: '', categories: ['herramientas'], images: ['img/productos/de010.jpg'], priceBase: 3.5, price1: 3.16, price2: 3, price3: 2.74 },
  /*DE-011*/{ id: 381, name: 'Destornillador PH 3x200mm', desc: '', categories: ['herramientas'], images: ['img/productos/de011.jpg'], priceBase: 4, price1: 3.63, price2: 3.44, price3: 3.16 },
  { id: 382, name: 'Destornillador punta pasante PH2 x 100 mm (245610)', desc: '', categories: ['herramientas'], images: ['img/productos/de0061.jpg'], priceBase: 3.5, price1: 3.14, price2: 2.96, price3: 2.69 },
  { id: 383, name: 'Destornillador punta pasante PH3 x 200 mm (245820)', desc: '', categories: ['herramientas'], images: ['img/productos/de012.jpg'], priceBase: 5, price1: 4.48, price2: 4.23, price3: 3.84 },
  { id: 384, name: 'Destornillador PZ1 x 100mm (242510)', desc: '', categories: ['herramientas'], images: ['img/productos/de013.jpg'], priceBase: 2.5, price1: 2.19, price2: 2.04, price3: 1.81 },
  /*DE-014*/{ id: 385, name: 'Destornillador PZ1x 150mm (242515)', desc: '', categories: ['herramientas'], images: ['img/productos/de014.jpg'], priceBase: 3, price1: 2.61, price2: 2.42, price3: 2.13 },
  { id: 386, name: 'Destornillador PZ2 x 100mm (242610)', desc: '', categories: ['herramientas'], images: ['img/productos/de0141.jpg'], priceBase: 3.5, price1: 3.02, price2: 2.78, price3: 2.42 },
  { id: 387, name: 'Destornillador PZ2 x 150mm (242615)', desc: '', categories: ['herramientas'], images: ['img/productos/de015.jpg'], priceBase: 4, price1: 3.46, price2: 3.18, price3: 2.77 },
  /*DE-016*/{ id: 388, name: 'Destornillador PZ3 x 200mm', desc: '', categories: ['herramientas'], images: ['img/productos/de016.jpg'], priceBase: 4, price1: 3.59, price2: 3.38, price3: 3.07 },
  /*DE-018*/{ id: 389, name: 'Destornillador SL 6x100 mm HOTECHE', desc: '', categories: ['herramientas'], images: ['img/productos/de018.jpg'], priceBase: 2.50, price1: 2.24, price2: 2.11, price3: 1.92 },
  /*DE-019*/{ id: 390, name: 'Destornillador SL 6x150 mm HOTECHE', desc: '', categories: ['herramientas'], images: ['img/productos/de019.jpg'], priceBase: 2.50, price1: 2.24, price2: 2.11, price3: 1.91 },
  /*DE-020*/{ id: 391, name: 'Destornillador SL 6x250 mm', desc: '', categories: ['herramientas'], images: ['img/productos/de020.jpg'], priceBase: 3, price1: 2.67, price2: 2.50, price3: 2.25 },
  /*DE-022*/{ id: 392, name: 'Destornillador SL 8x250mm', desc: '', categories: ['herramientas'], images: ['img/productos/de022.jpg'], priceBase: 4.50, price1: 4.01, price2: 3.77, price3: 3.40 },
  { id: 393, name: 'Detector de fuga fluorecente 2,5 ML', desc: '', categories: ['refrigeracion'], images: ['img/productos/de024.jpg'], priceBase: 2.8, price1: 2.52, price2: 2.38, price3: 2.16 },
  /*DE-025*/{ id: 394, name: 'Detector de Fugas de gas freon WJL-6000', desc: '', categories: ['refrigeracion'], images: ['img/productos/de025.jpg'], priceBase: 35, price1: 31.72, price2: 30.07, price3: 27.61 },
  { id: 395, name: 'Detector de fugas fluorescente 7.5 ml', desc: '', categories: ['refrigeracion'], images: ['img/productos/de0241.jpg'], priceBase: 5, price1: 4.54, price2: 4.3, price3: 3.96 },
  { id: 396, name: 'Detector de Voltaje Inteligente ANENG', desc: '', categories: ['electricidad'], images: ['img/productos/de026.jpg'], priceBase: 9, price1: 8.03, price2: 7.55, price3: 6.82 },
  /*DI-001*/{ id: 397, name: 'Disco de Lana para Pulir 5"/125mm', desc: '', categories: ['herramientas'], images: ['img/productos/di001.jpg'], priceBase: 4, price1: 3.61, price2: 3.41, price3: 3.12 },
  { id: 398, name: 'Disco de Lana para pulir 7"/180mm', desc: '', categories: ['herramientas'], images: ['img/productos/di002.jpg'], priceBase: 5, price1: 4.57, price2: 4.35, price3: 4.03 },
  { id: 399, name: 'Disco de lana para pulir de velcro 7"/180mm', desc: '', categories: ['herramientas'], images: ['img/productos/di003.jpg'], priceBase: 9, price1: 8.17, price2: 7.75, price3: 7.12 },
  /*DI-004*/{ id: 400, name: 'Disco de lijado de óxido de aluminio con velcro P120 7"/180 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg','img/productos/di004-1.jpg'], priceBase: 0.5, price1: 0.44, price2: 0.41, price3: 0.37 },
  { id: 401, name: 'Disco de lijado de óxido de aluminio con velcro P180 7"/180 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg','img/productos/di005-1.jpg'], priceBase: 0.5, price1: 0.44, price2: 0.41, price3: 0.37 },
  { id: 402, name: 'Disco de lijado de óxido de aluminio con velcro P240 5"/125 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg',], priceBase: 0.18, price1: 0.16, price2: 0.15, price3: 0.13 },
  { id: 403, name: 'Disco de lijado de óxido de aluminio con velcro P240 7"/180 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg',], priceBase: 0.4, price1: 0.35, price2: 0.33, price3: 0.29 },
  { id: 404, name: 'Disco de lijado de óxido de aluminio con velcro P240 9"/225 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg',], priceBase: 0.5, price1: 0.45, price2: 0.42, price3: 0.38 },
  { id: 405, name: 'Disco de lijado de óxido de aluminio con velcro P320 5"/125 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg'], priceBase: 0.25, price1: 0.21, price2: 0.2, price3: 0.17 },
  { id: 406, name: 'Disco de lijado de óxido de aluminio con velcro P320 7"/180 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg',], priceBase: 0.4, price1: 0.35, price2: 0.33, price3: 0.29 },
  /*DI-006*/{ id: 407, name: 'Disco de lijado de óxido de aluminio con velcro P40 7"/180 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg','img/productos/di006-1.jpg'], priceBase: 0.5, price1: 0.44, price2: 0.42, price3: 0.37 },
  /*DI-007*/{ id: 408, name: 'Disco de lijado de óxido de aluminio con velcro P60 7"/180 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg','img/productos/di007-1.jpg'], priceBase: 0.5, price1: 0.45, price2: 0.42, price3: 0.39 },
  { id: 409, name: 'Disco de lijado de óxido de aluminio con velcro P80 7"/180 mm x u', desc: '', categories: ['herramientas'], images: ['img/productos/di004.jpg'], priceBase: 0.5, price1: 0.44, price2: 0.41, price3: 0.37 },
  /*DI-009*/{ id: 410, name: 'Disco de Pulido de Lana 115 x 22.23 x 10mm', desc: '', categories: ['herramientas'], images: ['img/productos/di009.jpg'], priceBase: 3, price1: 2.67, price2: 2.50, price3: 2.25 },
  { id: 411, name: 'Disco para lijar con Velcro 115 mm x M14', desc: '', categories: ['herramientas'], images: ['img/productos/di011.jpg'], priceBase: 4, price1: 3.54, price2: 3.32, price3: 2.97 },
  { id: 412, name: 'Disco para lijar con Velcro 125 mm x M14', desc: '', categories: ['herramientas'], images: ['img/productos/di012.jpg'], priceBase: 4, price1: 3.57, price2: 3.35, price3: 3.03 },
  { id: 413, name: 'Disco para lijar con Velcro 180 mm x M14', desc: '', categories: ['herramientas'], images: ['img/productos/di013.jpg'], priceBase: 7.5, price1: 6.71, price2: 6.32, price3: 5.73 },
  /*DI-014*/{ id: 414, name: 'Disco para lijar con Velcro 5"', desc: '', categories: ['herramientas'], images: ['img/productos/di014.jpg','img/productos/di014-1.jpg'], priceBase: 4.50, price1: 4.03, price2: 3.80, price3: 3.45 },
  { id: 415, name: 'Disyuntor de transferencia manual (MTS) 63a 2P', desc: '', categories: ['electricidad'], images: ['img/productos/di017.jpg'], priceBase: 15, price1: 13.28, price2: 12.43, price3: 11.14 },
  { id: 416, name: 'Disyuntor de transferencia manual (MTS) 63a 4P', desc: '', categories: ['solar'], images: ['img/productos/di016.jpg'], priceBase: 25, price1: 22.43, price2: 21.14, price3: 19.21 },
  /*DO-001*/{ id: 417, name: 'Doblador de Tubos 3 en 1 (6/8/10 mm) C-271601', desc: '', categories: ['herramientas'], images: ['img/productos/do001.jpg'], priceBase: 20, price1: 17.09, price2: 15.64, price3: 13.46 },
  { id: 418, name: 'EcoFlow DELTA 3 Max Series Portable Power Station', desc: '(2048 wh)-4800 pico', categories: ['solar'], images: ['img/productos/estacion de energia portatil Delta 3 Max.jpeg'], priceBase: 1220, price1: 1150.61, price2: 1115.91, price3: 1063.87 },
  { id: 419, name: 'Escuadra de Soldadura Magnética 4" 50 lb', desc: '', categories: ['herramientas'], images: ['img/productos/es006-007.jpg'], priceBase: 6, price1: 5.39, price2: 5.09, price3: 4.63 },
  { id: 420, name: 'Escuadra de Soldadura Magnética 5" 75 lb', desc: '', categories: ['herramientas'], images: ['img/productos/es006-007.jpg'], priceBase: 12, price1: 10.97, price2: 10.45, price3: 9.68 },
  /*ES-008*/{ id: 421, name: 'Escuadra magnética 4pza (Mini Soporte de soldadura)', desc: '', categories: ['herramientas'], images: ['img/productos/es008.jpg'], priceBase: 9, price1: 8.09, price2: 7.64, price3: 6.96 },
  /*ES-009*/{ id: 422, name: 'Escuadra magnética de soldadura 3"/75mm', desc: '', categories: ['herramientas'], images: ['img/productos/es009.jpg'], priceBase: 4, price1: 3.60, price2: 3.40, price3: 3.10 },
  /*ES-010*/{ id: 423, name: 'Escuadra Magnética Para Soldadura 2 PCS (456067)', desc: '', categories: ['herramientas'], images: ['img/productos/es010.jpg'], priceBase: 16, price1: 14.41, price2: 13.62, price3: 12.42 },
  /*ES-013*/{ id: 424, name: 'Espatula 1,5"/38 mm mango engomado', desc: '', categories: ['herramientas'], images: ['img/productos/es013.jpg'], priceBase: 4, price1: 3.63, price2: 3.44, price3: 3.16 },
  { id: 425, name: 'Espatula 2-1/2"(60mm)', desc: '', categories: ['herramientas'], images: ['img/productos/es015.jpg'], priceBase: 3, price1: 2.7, price2: 2.54, price3: 2.32 },
  { id: 426, name: 'Espatula 2"(50mm)', desc: '', categories: ['herramientas'], images: ['img/productos/es014.jpg'], priceBase: 2.5, price1: 2.25, price2: 2.13, price3: 1.94 },
  { id: 427, name: 'Espatula 3"(75mm)', desc: '', categories: ['herramientas'], images: ['img/productos/es016.jpg'], priceBase: 3.8, price1: 3.35, price2: 3.13, price3: 2.8 },
  /*ES-017*/{ id: 428, name: 'Espatula 3"/75mm mango engomado', desc: '', categories: ['herramientas'], images: ['img/productos/es017.jpg'], priceBase: 4, price1: 3.66, price2: 3.49, price3: 3.23 },
  { id: 429, name: 'Espatula 4"(100mm)', desc: '', categories: ['herramientas'], images: ['img/productos/es018.jpg'], priceBase: 3, price1: 2.75, price2: 2.63, price3: 2.45 },
  /*ES-019*/{ id: 430, name: 'Espátula 4"/100 mm mango engomado', desc: '', categories: ['herramientas'], images: ['img/productos/es019.jpg'], priceBase: 3, price1: 2.70, price2: 2.55, price3: 2.32 },
  /*ES-020*/{ id: 431, name: 'Espatula 5"(125 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/es020.jpg'], priceBase: 4, price1: 3.59, price2: 3.39, price3: 3.08 },
  { id: 432, name: 'Espatula 6"(150mm)', desc: '', categories: ['herramientas'], images: ['img/productos/es021.jpg'], priceBase: 5.5, price1: 4.89, price2: 4.59, price3: 4.13 },
  { id: 433, name: 'Espejo de Inspección 3cm', desc: '', categories: ['refrigeracion'], images: ['img/productos/es022.jpg'], priceBase: 5, price1: 4.49, price2: 4.24, price3: 3.86 },
  { id: 434, name: 'Espejo de Inspección 5cm', desc: '', categories: ['refrigeracion'], images: ['img/productos/es023.jpg'], priceBase: 6, price1: 5.49, price2: 5.23, price3: 4.85 },
  { id: 435, name: 'Estacion de energia portatil DABBSON', desc: '', categories: ['solar'], images: ['img/productos/Estacion de energia portatil DABBSON.jpeg'], priceBase: 930, price1: 872.86, price2: 844.28, price3: 840  },
  { id: 436, name: 'Estacion de Energia Portatil Delta 3 Classic', desc: '', categories: ['solar'], images: ['img/productos/estacion de energia portatil Delta 3 Classic.jpeg'], priceBase: 720, price1: 670.46, price2: 645.69, price3: 610 },
  /*ES-025*/{ id: 437, name: 'Estaño Para Soldar de 1.0mm 1/2lb 60/40 (rollo 25 m)- venta x metro', desc: '', categories: ['herramientas'], images: ['img/productos/es025.jpg','img/productos/es025-1.jpg'], priceBase: 0.50, price1: 0.45, price2: 0.42, price3: 0.38 },
  { id: 438, name: 'Expansor de tubo de cobre 1/4-3/4"', desc: '', categories: ['herramientas'], images: ['img/productos/ex0031.jpg'], priceBase: 6, price1: 5.37, price2: 5.05, price3: 4.58 },
  { id: 439, name: 'Expansor de tubo de cobre set 5 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/ex002.jpg'], priceBase: 16, price1: 14.36, price2: 13.54, price3: 12.31 },
  { id: 440, name: 'Extensión 16 puestos con puerto USB y puerto C tipo torre 2.68 m', desc: '', categories: ['electricas'], images: ['img/productos/ex012.jpg'], priceBase: 38, price1: 34.88, price2: 33.32, price3: 30.97 },
  { id: 441, name: 'Extensión 8 puestos con puerto USB y puerto C', desc: '', categories: ['solar'], images: ['img/productos/ex010.jpg'], priceBase: 18, price1: 16.46, price2: 15.68, price3: 14.53 },
  { id: 442, name: 'Extensión 8 puestos con puerto USB y puerto C cable 1.5 m', desc: '', categories: ['electricas'], images: ['img/productos/ex011.jpg'], priceBase: 20, price1: 18.26, price2: 17.4, price3: 16.09 },
  /*ex-005*/{ id: 443, name: 'Extensión con Barrena 30 cm de Largo', desc: '', categories: ['herramientas'], images: ['img/productos/ex005.jpg'], priceBase: 8, price1: 6.93, price2: 6.40, price3: 5.59 },
  /*EX-006*/{ id: 444, name: 'Extractor de Engranajes de 2 Mordazas 3"/75 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ex006.jpg','img/productos/ex006-1.jpg'], priceBase: 16, price1: 14.42, price2: 13.62, price3: 12.44 },
  /*EX-008*/{ id: 445, name: 'Extractor de Engranajes de 3 Mordazas 3"/75mm', desc: '', categories: ['herramientas'], images: ['img/productos/ex008.jpg'], priceBase: 20, price1: 18.50, price2: 17.75, price3: 16.62 },
  /*FA-005*/{id: 446, name: 'Fan o Micromotor 10W 0.2AMP C-11279', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa005.jpg'], priceBase: 16, price1: 13.78, price2: 12.67, price3: 11.00 },
  { id: 447, name: 'Fan o Micromotor 110 v 120*120*38 50/60 HZ 23/27W 0.23/0.24A 2700/2800 rpm', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa007.jpg'], priceBase: 16, price1: 13.96, price2: 12.94, price3: 11.41 },
  { id: 448, name: 'Fan o Micromotor 110v Cowplandt C-20357', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa015.jpg'], priceBase: 14, price1: 12.12, price2: 11.18, price3: 9.76 },
  /*FA-018*/{ id: 449, name: 'Fan o Micromotor 110v cowplandt Carmelita C-20358', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa018.jpg'], priceBase: 14, price1: 12.12, price2: 11.18, price3: 9.76 },
  /*FA-019*/{ id: 450, name: 'Fan o Micromotor 110V D7-2 Cowplandt C-20350', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa019.jpg'], priceBase: 13, price1: 11.36, price2: 10.54, price3: 9.31 },
  /*FA-020*/{ id: 451, name: 'Fan o Micromotor 110v Nev 2261 carmelita 2 cables (C-20405)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa020.jpg'], priceBase: 13, price1: 11.51, price2: 10.77, price3: 9.65 },
  { id: 452, name: 'Fan o Micromotor 110v Nev 24-2-10A (C-20414)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa021.jpg'], priceBase: 16, price1: 14.08, price2: 13.13, price3: 11.69 },
  { id: 453, name: 'Fan o Micromotor 110v Nev CCW-9MM carmelita 2 cables (C-20407)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa022.jpg'], priceBase: 13, price1: 11.47, price2: 10.7, price3: 9.55 },
  { id: 454, name: 'Fan o Micromotor 110v Nev F61-10 Negro 2 cables (C-20367)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa023.jpg'], priceBase: 12, price1: 10.51, price2: 9.77, price3: 8.65 },
  { id: 455, name: 'Fan o Micromotor 110v Nev F61-10G 2 cables con terminales (C-20368)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa024.jpg'], priceBase: 12, price1: 10.53, price2: 9.8, price3: 8.7 },
  { id: 456, name: 'Fan o Micromotor 110v Nev IS-32108SCH cables c/enchufe (C-20366)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa025.jpg'], priceBase: 13, price1: 11.54, price2: 10.81, price3: 9.72 },
  { id: 457, name: 'Fan o Micromotor 110v Nev IS-3210DWNFF-2 cables c/enchufe (C-20409)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa026.jpg'], priceBase: 12, price1: 10.43, price2: 9.65, price3: 8.48 },
  { id: 458, name: 'Fan o Micromotor 110v Nev MA-61103D-2 Negro 2 cables (C-20364)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa009.jpg'], priceBase: 12, price1: 10.52, price2: 9.79, price3: 8.68 },
  /*FA-026*/{ id: 459, name: 'Fan o Micromotor 12W 115V Cowplandt C-9427', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa028.jpg'], priceBase: 13, price1: 11.34, price2: 10.52, price3: 9.27 },
  { id: 460, name: 'Fan o Micromotor 3612JL-04W-S49 Samsung 12v Cuadrado 0.3A (3 cables con conector)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa0472.jpg'], priceBase: 25, price1: 22.11, price2: 20.67, price3: 18.5 },
  { id: 461, name: 'Fan o Micromotor 5,5W 0,09A terminales C-11288', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa029.jpg'], priceBase: 15, price1: 12.94, price2: 11.91, price3: 10.37 },
  /*FA-033*/{ id: 462, name: 'Fan o Micromotor Nev 2G1AF4 110/60H Cowpland (C-20416)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa033.jpg'], priceBase: 13, price1: 11.34, price2: 10.51, price3: 9.26 },
  /*FA-034*/{ id: 463, name: 'Fan o Micromotor Nev CMR-343E 110v cowplandt C-1679', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa034.jpg'], priceBase: 12, price1: 10.55, price2: 9.83, price3: 8.74 },
  /*FA-036*/{ id: 464, name: 'Fan o Micromotor Nev P930035-A 110/60H (C-20410)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa036.jpg'], priceBase: 12, price1: 10.44, price2: 9.65, price3: 8.48 },
  /*FA-037*/{ id: 465, name: 'Fan o Micromotor Nev ZYD-02J18 110/60H Cowpland (C-20413)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa037.jpg'], priceBase: 13, price1: 11.32, price2: 10.47, price3: 9.21 },
  { id: 466, name: 'Fan o Micromotor ori evap LG e/grueso C-8083', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa039.jpg'], priceBase: 13, price1: 11.5, price2: 10.74, price3: 9.62 },
  { id: 467, name: 'Fan o Micromotor ori evap samsung 110v e/grueso C-8079', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa040.jpg'], priceBase: 13, price1: 11.51, price2: 10.77, price3: 9.65 },
  /*FA-042*/{ id: 468, name: 'Fan o Micromotor para Nev.Multiple RMM-12v 2.5w (6331)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa042.jpg'], priceBase: 35, price1: 29.59, price2: 26.89, price3: 22.83 },
  /*FA-044*/{ id: 469, name: 'Fan o Micromotor para refrigerador 12v (C-20374)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa044.jpg'], priceBase: 20, price1: 17.88, price2: 16.82, price3: 15.23 },
  /*FA-048*/{ id: 470, name: 'Fan o Micromotor refrigerador Mabe', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa048.jpg'], priceBase: 5, price1: 4.41, price2: 4.12, price3: 3.68 },
  /*FA-049*/{ id: 471, name: 'Fan o micromotor Vent Nevera DC12V 3.21W 0.268A (C-22069)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa049.jpg'], priceBase: 20, price1: 17.62, price2: 16.43, price3: 14.64 },
  { id: 472, name: 'Fan o Motor de Ventilador Axial 300 mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa052.jpg'], priceBase: 120, price1: 103.23, price2: 94.85, price3: 82.27 },
  { id: 473, name: 'Fan o Motor de Ventilador Axial 300MM YWF4E-300SE (Extractor) 1PH', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa054.jpg'], priceBase: 160, price1: 135.15, price2: 122.73, price3: 104.09 },
  { id: 474, name: 'Fan o Motor de Ventilador Axial 350 mm 350SE 3PH (Extractor) 3PH', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa057.jpg'], priceBase: 160, price1: 137.68, price2: 126.52, price3: 109.78 },
  { id: 475, name: 'Fan o Motor de Ventilador Axial 450MM YWF4E-450BC', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa062.jpg'], priceBase: 190, price1: 164.36, price2: 151.54, price3: 132.31 },
  /*FI-013*/{ id: 476, name: 'Fan o Motor de Ventilador Axial 450MM YWF4E-450BC', desc: '', categories: ['refrigeracion'], images: ['img/productos/fi013.jpg'], priceBase: 14, price1: 12.68, price2: 12.01, price3: 11.02 },
  /*FA-065*/{ id: 477, name: 'Fan o Motor Tiro Forzado 110v 18w 254mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa065.jpg'], priceBase: 25, price1: 22.21, price2: 20.81, price3: 18.72 },
  /*FA-066*/{ id: 478, name: 'Fan o Motor Tiro Forzado 110v 34w 300mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/fa066.jpg'], priceBase: 32, price1: 28.47, price2: 26.70, price3: 24.06 }, 
  /*FA-091*/{ id: 479, name: 'Fan/Motor de Estufa infrarojo', desc: '', categories: ['herramientas'], images: ['img/productos/fa091.jpg'], priceBase: 5, price1: 4.47, price2: 4.21, price3: 3.81 },
  /*FI-002*/{ id: 480, name: 'Filtro con tuerca', desc: '', categories: ['refrigeracion'], images: ['img/productos/fi002.jpg'], priceBase: 4, price1: 3.61, price2: 3.41, price3: 3.11 },
  { id: 481, name: 'Filtro domestico Sellado al Vacio', desc: '', categories: ['refrigeracion'], images: ['img/productos/fi005.jpg'], priceBase: 2.5, price1: 2.18, price2: 2.03, price3: 1.79 },
  { id: 482, name: 'Filtro Secador doméstico 5/16 x 1/4 kaled 2T Hercules', desc: '', categories: ['refrigeracion'], images: ['img/productos/fi009.jpg'], priceBase: 4, price1: 3.56, price2: 3.34, price3: 3.01 },
  /*FI-010*/{ id: 483, name: 'Filtro secador gigante con fitin de carga 25g', desc: '', categories: ['refrigeracion'], images: ['img/productos/fi010.jpg'], priceBase: 4, price1: 3.51, price2: 3.27, price3: 2.90 },
  { id: 484, name: 'Filtro/regulador y lubricador tamaño del puerto : 1/4" (Max 1MPA)', desc: '', categories: ['refrigeracion'], images: ['img/productos/fi014.png'], priceBase: 12, price1: 10.89, price2: 10.33, price3: 9.5 },
  /*FI-015*/{ id: 485, name: 'Fitting o Valvula de carga', desc: '', categories: ['refrigeracion'], images: ['img/productos/fi015.jpg'], priceBase: 1, price1: 0.88, price2: 0.82, price3: 0.73 },
  /*FL-001*/{ id: 486, name: 'Flota de esponja 240x100x15mm Roja', desc: '', categories: ['herramientas'], images: ['img/productos/fl001.jpg','img/productos/fl001-1.jpg'], priceBase: 14, price1: 12.68, price2: 12.01, price3: 11.02 },
  /*FL-003*/{ id: 487, name: 'Flota Esponja/Plástico con Hidrocaucho 240x100x14mm', desc: '', categories: ['herramientas'], images: ['img/productos/fl003.jpg'], priceBase: 10, price1: 9.02, price2: 8.53, price3: 7.80 },
  /*FU-001*/{ id: 488, name: 'Fuelle/Cauchito de Lavadora 3 niveles con muelle', desc: '', categories: ['herramientas'], images: ['img/productos/fu001.jpg'], priceBase: 4.50, price1: 3.96, price2: 3.69, price3: 3.28 },
  /*FU-003*/{ id: 489, name: 'Funda de Limpieza para Split 18000btu (100 cm) verde', desc: '', categories: ['herramientas'], images: ['img/productos/fu003.jpg'], priceBase: 12, price1: 10.69, price2: 10.04, price3: 9.06 },
  /*FU-0042*/{ id: 490, name: 'Funda de Limpieza para Split de 1 a 1.5 ton / Q-532 azul', desc: '', categories: ['herramientas'], images: ['img/productos/fu0042.jpg'], priceBase: 28, price1: 25.27, price2: 23.90, price3: 21.85 },
  { id: 491, name: 'Gafas de proteccion para luz UV/Detección fugas', desc: '', categories: ['refrigeracion'], images: ['img/productos/ga001.jpg'], priceBase: 5, price1: 4.35, price2: 4.02, price3: 3.54 },
  /*GA-003*/{ id: 492, name: 'Gafas Deportivas', desc: '', categories: ['herramientas'], images: ['img/productos/ga003.jpg'], priceBase: 5, price1: 4.48, price2: 4.22, price3: 3.84 },
  /*GR-002*/{ id: 493, name: 'Grapa 10J 10mm 0.6 x1.2mm (5000 PCS)', desc: '', categories: ['herramientas'], images: ['img/productos/gr002.jpg'], priceBase: 7, price1: 6.32, price2: 5.98, price3: 5.48 },
  /*GR-003*/{ id: 494, name: 'Grapa 10J 13mm-Espesor *Ancho: 0.6 x1.2mm (5000 PCS)', desc: '', categories: ['herramientas'], images: ['img/productos/gr003.jpg'], priceBase: 8, price1: 7.27, price2: 6.91, price3: 6.36 },
  /*GR-004*/{ id: 495, name: 'Grapa 10J 16mm-Espesor *Ancho: 0.6 x 1.2mm (5000 PCS)', desc: '', categories: ['herramientas'], images: ['img/productos/gr004.jpg'], priceBase: 8, price1: 7.34, price2: 7.01, price3: 6.52 },
  /*GR-005*/{ id: 496, name: 'Grapa 10J 22mm-Espesor*Ancho: 0.6 x1.2mm (5000 PCS)', desc: '', categories: ['herramientas'], images: ['img/productos/gr005.jpg'], priceBase: 12, price1: 10.83, price2: 10.24, price3: 9.37 },
  /*GR-007*/{ id: 497, name: 'Grapa de la Serie 4J(408J) Clavo de Aire (5000 PCS)', desc: '', categories: ['herramientas'], images: ['img/productos/gr007.jpg'], priceBase: 4, price1: 3.63, price2: 3.45, price3: 3.18 },
  /*GR-009*/{ id: 498, name: 'Grapadora Cromada 4-8mm incluye 100 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/gr009.jpg'], priceBase: 8, price1: 7.33, price2: 7.00, price3: 6.49 },
  /*GR-011*/{ id: 499, name: 'Grapas Serie 80/8010 (12.8 x10mm) 5000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/gr011.jpg'], priceBase: 6, price1: 5.49, price2: 5.24, price3: 4.86 },
  /*GR-010*/{ id: 500, name: 'Grapas Serie 80/8010 (12.8 x12mm) 5000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/gr010.jpg'], priceBase: 6, price1: 5.57, price2: 5.35, price3: 5.02 },
  /*GR-012*/{ id: 501, name: 'Grapas Serie 80/8010 (12.8 x14mm) 5000 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/gr012.jpg'], priceBase: 6, price1: 5.58, price2: 5.37, price3: 5.06 },
  { id: 502, name: 'Hidrolavadora 110v Hoteche -1400 W- 1525psi', desc: '', categories: ['herramientas'], images: ['img/productos/hi001.jpg'], priceBase: 160, price1: 144.87, price2: 137.3, price3: 125.95 },
  { id: 503, name: 'Hidrolavadora 110v Hoteche -1650W', desc: '', categories: ['herramientas'], images: ['img/productos/hi008.jpg'], priceBase: 190, price1: 171.38, price2: 162.07, price3: 148.11 },
  { id: 504, name: 'Inversor híbrido SOLAR PowerMr 8KW 48Vdc 110/220V Split Phase', desc: '', categories: ['solar'], images: ['img/productos/in006.jpg'], priceBase: 1250, price1: 1250, price2: 1250, price3: 1100 },
  { id: 505, name: 'Inversor híbrido SOLAR PowMr 5KW 48Vdc 120V (monofásico), 120V/240V ', desc: '', categories: ['solar'], images: ['img/productos/in004.jpg'], priceBase: 850, price1: 850, price2: 850, price3: 800 },
  { id: 506, name: 'Inversor híbrido SOLAR PowMr 6.5KW 48Vdc 120/240 V (Fase dividida)', desc: '', categories: ['solar'], images: ['img/productos/in005.jpg'], priceBase: 1100, price1: 1100, price2: 1100, price3: 1050 },
  { id: 507, name: 'Inversor híbrido SOLAR SUMRY 4000W/120VAC', desc: '', categories: ['solar'], images: ['img/productos/inversor negro.jpg'], priceBase: 400, price1: 400, price2: 400, price3: 400 },
  { id: 508, name: 'Jeringa Inyectora de aceite/tinte pra coche -30 mL', desc: '', categories: ['refrigeracion'], images: ['img/productos/je001.jpg'], priceBase: 20, price1: 18.15, price2: 17.23, price3: 15.84 },
  { id: 509, name: 'Jucon o Pinza Amperimetrica ANENG /Capacitancia MT87', desc: '', categories: ['electricas'], images: ['img/productos/ju0012.jpg'], priceBase: 30, price1: 30, price2: 30, price3: 30},
  { id: 510, name: 'Jucon o Pinza Amperimetrica ANENG /Capacitancia ST170', desc: '', categories: ['electricidad','herramientas'], images: ['img/productos/ju0013.jpg'], priceBase: 30, price1: 30, price2: 30, price3: 30 },
  { id: 511, name: 'Jucon o Pinza Amperimetrica ANENG /Capacitancia ST180', desc: '', categories: ['herramientas'], images: ['img/productos/ju002.jpg'], priceBase: 30, price1: 26.21, price2: 24.31, price3: 21.47 },
  { id: 512, name: 'Juego 5 PCS de Cepillo de Alambre Circular 1/4" con vástago', desc: '', categories: ['herramientas'], images: ['img/productos/ju010.png'], priceBase: 9, price1: 8, price2: 7.5, price3: 6.75 },
  /*JU-012*/{ id: 513, name: 'Juego Brocas 19 piezas (barrenas mm caja metal desde 1 mm hasta 10 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/ju012.jpg'], priceBase: 15, price1: 13.32, price2: 12.48, price3: 11.21 },
  { id: 514, name: 'Juego Brocas 25 piezas (barrenas mm caja metal)', desc: '', categories: ['herramientas'], images: ['img/productos/ju013.jpg'], priceBase: 32, price1: 28.6, price2: 26.9, price3: 24.34 },
  /*JU-019*/{ id: 515, name: 'Juego de 6 Brocas HSS (3 brocas escalonadas y 3 barrenas) sin caja', desc: '', categories: ['herramientas'], images: ['img/productos/ju019.jpg'], priceBase: 25, price1: 22.21, price2: 20.81, price3: 8.87 },
  { id: 516, name: 'Juego de 6 destornilladores Hoteche', desc: '', categories: ['herramientas'], images: ['img/productos/ju020.jpg'], priceBase: 12, price1: 10.61, price2: 9.92, price3: 8.87 },
  /*JU-0201*/{ id: 517, name: 'Juego de 6 destornilladores Vtech (VHT02181)', desc: '', categories: ['herramientas'], images: ['img/productos/ju0201.jpg'], priceBase: 6, price1: 5.21, price2: 4.81, price3: 4.21 },
  { id: 518, name: 'Juego de 9 piezas llaves hexagonales (allen) cortas', desc: '', categories: ['herramientas'], images: ['img/productos/ju023.png'], priceBase: 6, price1: 5.35, price2: 5.02, price3: 4.53 },
  /*JU-0241*/{ id: 519, name: 'Juego de 9 piezas llaves hexagonales (allen) extra largas', desc: '', categories: ['herramientas'], images: ['img/productos/ju0241.jpg'], priceBase: 7, price1: 6.19, price2: 5.79, price3: 5.19 },
  { id: 520, name: 'Juego de 9 piezas llaves hexagonales (allen) largas', desc: '', categories: ['herramientas'], images: ['img/productos/ju024.png'], priceBase: 7, price1: 6.2, price2: 5.8, price3: 5.2 },
  { id: 521, name: 'Juego de Adaptadores de dados de impacto 6 piezas C-206106', desc: '', categories: ['herramientas'], images: ['img/productos/ju027.jpg'], priceBase: 14, price1: 12.54, price2: 11.81, price3: 10.72 },
  /*JU-029*/{ id: 522, name: 'Juego de barrenas para madera 5 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/ju029.jpg'], priceBase: 3.50, price1: 3.10, price2: 2.91, price3: 2.61 },
  /*JU-030*/{ id: 523, name: 'Juego de Broca Avellanador 7 Pcs', desc: '', categories: ['herramientas'], images: ['img/productos/ju030.jpg'], priceBase: 22, price1: 19.95, price2: 18.92, price3: 17.38 },
  { id: 524, name: 'Juego de Brocas Macho 6 piezas HSS Hoteche ( M3 a M10 )', desc: '', categories: ['herramientas'], images: ['img/productos/ju034.png'], priceBase: 14, price1: 12.6, price2: 11.9, price3: 10.84 },
  /*JU-036*/{ id: 525, name: 'Juego de Brocas Para Martillo 17 piezas (para hormigón)', desc: '', categories: ['herramientas'], images: ['img/productos/ju036.jpg','img/productos/ju036-1.jpg'], priceBase: 50, price1: 44.65, price2: 41.98, price3: 37.97 },
  { id: 526, name: 'Juego de Brocas Para Taladro SDS PLUS (para hormigón) 5PCS', desc: '', categories: ['herramientas'], images: ['img/productos/ju038.png'], priceBase: 10, price1: 8.95, price2: 8.42, price3: 7.63 },
  { id: 527, name: 'Juego de Dados 14 piezas', desc: '', categories: ['herramientas'], images: ['img/productos/ju042.jpg'], priceBase: 18, price1: 16.11, price2: 15.17, price3: 13.75 },
  { id: 528, name: 'Juego de destornillador Hoteche 2 piezas', desc: '', categories: ['herramientas'], images: ['img/productos/ju043.jpg'], priceBase: 4, price1: 3.58, price2: 3.37, price3: 3.06 },
  { id: 529, name: 'Juego de Destornillador ratchet 14 en 1 (articulado)', desc: '', categories: ['herramientas'], images: ['img/productos/ju046.jpg'], priceBase: 10, price1: 8.99, price2: 8.49, price3: 7.73 },
  { id: 530, name: 'Juego de destornilladores de precisión de 6 piezas (mango engomado) 241806', desc: '', categories: ['herramientas'], images: ['img/productos/ju049.jpg'], priceBase: 4, price1: 3.51, price2: 3.27, price3: 2.91 },
  { id: 531, name: 'Juego de destornilladores de precisión de 6 piezas (mango metálico) 242006', desc: '', categories: ['herramientas'], images: ['img/productos/ju050.jpg'], priceBase: 4, price1: 3.56, price2: 3.34, price3: 3.02 },
  /*JU-0421*/{ id: 532, name: 'Juego de dobladora de tubos tipo ballesta marca VEVOR Profesional de 1/4 a 7/8', desc: '', categories: ['herramientas'], images: ['img/productos/ju0421.jpg'], priceBase: 160, price1: 147.05, price2: 140.58, price3: 130.87 },
  { id: 533, name: 'Juego de extensiones para taladro incluye adaptadores 6 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/ju051.jpg'], priceBase: 18, price1: 16.42, price2: 15.63, price3: 14.44 },
  { id: 534, name: 'Juego de Extractor de pernos y tuercas 11 piezas', desc: '', categories: ['herramientas'], images: ['img/productos/ju052.jpg'], priceBase: 28, price1: 25.32, price2: 23.98, price3: 21.97 },
  /*ju-053*/{ id: 535, name: 'Juego de extractor de tornillos 5 piezas', desc: '', categories: ['herramientas'], images: ['img/productos/ju053.jpg'], priceBase: 4, price1: 3.55, price2: 3.33, price3: 2.99 },
  /*JU-0242*/{ id: 536, name: 'Juego de Fresador 160W 210 Pcs', desc: '', categories: ['herramientas'], images: ['img/productos/ju0242.jpg'], priceBase: 60, price1: 54.05, price2: 51.08, price3: 46.61 },
  /*JU-0543*/{ id: 537, name: 'Juego de herramientas de crimpado para terminales de cable de bateria de ALTA resistencia (AWG 8-1/0) 6mm-50 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ju0543.jpg'], priceBase: 80, price1: 69.99, price2: 64.99, price3: 57.48 },
  /*JU-0571*/{ id: 538, name: 'Juego de limas para metal 3 piezas 8"/200 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ju0571.jpg'], priceBase: 10, price1: 9.17, price2: 8.75, price3: 8.13 },
  /*ju-061*/{ id: 539, name: 'Juego de Maguera R410 1 m', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/ju061.jpg'], priceBase: 16, price1: 14.44, price2: 13.66, price3: 12.50 },
  /*JU-062*/{ id: 540, name: 'Juego de manguera 410 1.5m DCM', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/ju062.jpg'], priceBase: 18, price1: 15.95, price2: 14.93, price3: 13.39 },
  /*JU-064*/{ id: 541, name: 'Juego de Manguera R22 1m/largo DCM', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/ju064.jpg'], priceBase: 16, price1: 14.30, price2: 13.46, price3: 12.19 },
  { id: 542, name: 'Juego de Manómetro R410/134/22/404- 4000psi (C-23884)', desc: '', categories: ['refrigeracion'], images: ['img/productos/ju0661.jpg'], priceBase: 50, price1: 45.26, price2: 42.89, price3: 39.34 },
  { id: 543, name: 'Juego de manómetro Universal 0-500 psi', desc: '', categories: ['refrigeracion'], images: ['img/productos/ju0663.jpg'], priceBase: 50, price1: 44.32, price2: 41.47, price3: 37.21 },
  { id: 544, name: 'Juego de Manometro Universal con accesorios', desc: '', categories: ['refrigeracion'], images: ['img/productos/ju067.jpg'], priceBase: 80, price1: 71.47, price2: 67.2, price3: 60.8 },
  { id: 545, name: 'Juego de manómetro Universal con adaptadores y válvula 0-500 psi', desc: '', categories: ['refrigeracion'], images: ['img/productos/ju0662.jpg'], priceBase: 50, price1: 45.77, price2: 43.66, price3: 40.49 },
  { id: 546, name: 'Juego de Manometros R410a/R134a/R22 Cowplandt', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/manometro.jpg'], priceBase: 40, price1: 34.55, price2: 31.83, price3: 27.75 },
  { id: 547, name: 'Juego de mini Alicate de Bloqueo 5" de 3 piezas', desc: '', categories: ['herramientas'], images: ['img/productos/ju069.jpg'], priceBase: 9, price1: 8.1, price2: 7.65, price3: 6.97 },
  /*JU-070*/{ id: 548, name: 'Juego de Ponchadores de Agujeros (Centro Punto Hueco 2,5-10 mm) 9 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/ju070.jpg'], priceBase: 7, price1: 6.24, price2: 5.87, price3: 5.30 },
  /*JU-0711*/{ id: 549, name: 'Juego de Puntas de Destornillador 29Pcs (250929)', desc: '', categories: ['herramientas'], images: ['img/productos/ju0711.jpg'], priceBase: 5, price1: 4.44, price2: 4.16, price3: 3.74 },
  /*JU-072*/{ id: 550, name: 'Juego de Punzones Huecos 12 piezas (3-19 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/ju072.jpg'], priceBase: 15, price1: 13.41, price2: 12.62, price3: 11.43 },
  /*JU-073*/{ id: 551, name: 'Juego de Sargentos Tipo C Ligera 3 Piezas (C-290501)', desc: '', categories: ['herramientas'], images: ['img/productos/ju073.jpg'], priceBase: 10, price1: 8.95, price2: 8.42, price3: 7.63 },
  /*JU-074*/{ id: 552, name: 'Juego de sierra de agujeros para madera 7 pz 2"', desc: '', categories: ['herramientas'], images: ['img/productos/ju074.jpg'], priceBase: 8, price1: 7.11, price2: 6.66, price3: 5.99 },
  /*JU-075*/{ id: 553, name: 'Juego de sierras de Copa P/Metal 5PCS', desc: '', categories: ['herramientas'], images: ['img/productos/ju075.png'], priceBase: 22, price1: 20.16, price2: 19.24, price3: 17.86 },
  { id: 554, name: 'Juego de sierras para Agujero 3PCS', desc: '', categories: ['herramientas'], images: ['img/productos/ju077.png'], priceBase: 4, price1: 3.63, price2: 3.45, price3: 3.17 },
  /*JU-0471*/{ id: 555, name: 'Juego Destornillador rachet de 23 piezas (250923)', desc: '', categories: ['herramientas'], images: ['img/productos/ju0471.jpg'], priceBase: 10, price1: 8.91, price2: 8.36, price3: 7.54 },
  /*JU-079*/{ id: 556, name: 'Juego Expansor para ensanchar tuberias (Virulero pequeño)', desc: '', categories: ['herramientas'], images: ['img/productos/ju079.jpg'], priceBase: 16, price1: 14.45, price2: 13.68, price3: 12.52 },
  /*JU-081*/{ id: 557, name: 'Juego para roscas macho y hembra 20 Piezas (640207)', desc: '', categories: ['herramientas'], images: ['img/productos/ju0810.jpg'], priceBase: 36, price1: 32.4, price2: 30.61, price3: 27.91 },
  /*JU-080*/{ id: 558, name: 'Juego Puntas Dobles de Destornillador 10 PCS PH2-110 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ju080.jpg'], priceBase: 8, price1: 7.15, price2: 6.73, price3: 6.09 },
  { id: 559, name: 'Junta de goma para manguera de 50 pcs', desc: '', categories: ['herramientas'], images: ['img/productos/ju082.jpg'], priceBase: 6, price1: 5.2, price2: 4.8, price3: 4.2 },
  { id: 560, name: 'Junta de refrigerador con Iman (2,5 m)', desc: '', categories: ['refrigeracion'], images: ['img/productos/ju084.png'], priceBase: 20, price1: 17.81, price2: 16.72, price3: 15.08 },
  /*JU-086*/{ id: 561, name: 'Junta/Caucho Olla Reina 5-6 Litros', desc: '', categories: [''], images: ['img/productos/ju086.jpg'], priceBase: 5, price1: 4.60, price2: 4.40, price3: 4.10 },
  { id: 562, name: 'Kit Acople Lic Oster', desc: '', categories: ['herramientas'], images: ['img/productos/ki001.jpg'], priceBase: 2.8, price1: 2.43, price2: 2.25, price3: 1.97 },
  /*KI-007*/{ id: 563, name: 'Kit de Aerógrafo 7cc', desc: '', categories: ['herramientas'], images: ['img/productos/ki007.jpg'], priceBase: 25, price1: 22.51, price2: 21.27, price3: 19.41 },
  /*KI-010*/{ id: 564, name: 'Kit de conectores variados (800 pcs) con pinza de crimpado (30-5 AWG)', desc: '', categories: ['electricidad'], images: ['img/productos/ki010.jpg'], priceBase: 55, price1: 48.4, price2: 45.1, price3: 40.15 },
  { id: 565, name: 'Kit de conectores variados 1200 pcs y pinza de Crimpado', desc: '', categories: ['solar','electricas'], images: ['img/productos/pinza crimpadora.jpg'], priceBase: 45, price1: 38.64, price2: 35.46, price3: 30.69 },
  { id: 566, name: 'Kit de conectores variados 2000 pcs y pinza de Crimpado', desc: '', categories: ['solar','electricas'], images: ['img/productos/pinza crimpadora.jpg'], priceBase: 50, price1: 44.41, price2: 41.61, price3: 37.42 },
  /*KI-014*/{ id: 567, name: 'Kit de fundas termorretráctil rojo -negro 200 pcs (3:1)', desc: '', categories: ['electricidad'], images: ['img/productos/ki014.jpg'], priceBase: 18, price1: 15.61, price2: 14.41, price3: 12.62 },
  { id: 568, name: 'Kit de montaje 1/4 y 3/8 cobre-aluminio 3M', desc: '', categories: ['refrigeracion'], images: ['img/productos/ki002.jpg'], priceBase: 30, price1: 27.42, price2: 26.13, price3: 24.19 },
  /*KI-009*/{ id: 569, name: 'Kit para instalación de paneles solares (1 pinza crimpado AWG 13-10,10 pares MC4,2 llaves inglesas', desc: '', categories: ['electricidad'], images: ['img/productos/ki009.jpg'], priceBase: 55, price1: 48.58, price2: 45.37, price3: 40.56 },
  { id: 570, name: 'Kit para limpieza de drenaje de refrigeracion', desc: '', categories: ['refrigeracion'], images: ['img/productos/ki006.jpg'], priceBase: 5, price1: 4.59, price2: 4.39, price3: 4.08 },
  /*LA-004*/{ id: 571, name: 'Lampara de cabeza sensor LED doble luz blanca 1200 mAh', desc: '', categories: ['solar'], images: ['img/productos/la004.jpg'], priceBase: 10, price1: 9.01, price2: 8.51, price3: 7.76 },
  { id: 572, name: 'Lampara solar c/ señuelo cámara de seguridad y sensor de movimiento 77 luces led', desc: '', categories: ['electricidad'], images: ['img/productos/la010.jpg'], priceBase: 18, price1: 15.99, price2: 14.99, price3: 13.48 },
  { id: 573, name: 'Lampara solar con sensor de movimiento c/mando 84 x 225 mm 1200 mAh', desc: '', categories: ['solar'], images: ['img/productos/la006.jpg'], priceBase: 18, price1: 16.02, price2: 15.03, price3: 13.55 },
  { id: 574, name: 'Lampara Solar con Sensor Led (3 luces)', desc: '', categories: ['solar'], images: ['img/productos/lampara.png'], priceBase: 25, price1: 21.77, price2: 20.15, price3: 17.73 },
  /*LE-004*/{ id: 575, name: 'Lentes Oscuros de Seguridad (negro) 435102', desc: '', categories: ['herramientas'], images: ['img/productos/le004.jpg'], priceBase: 2.50, price1: 2.19, price2: 2.03, price3: 1.79 },
  { id: 576, name: 'Levantador de succión simple máx 25kg', desc: '', categories: ['herramientas'], images: ['img/productos/le002.jpg'], priceBase: 10, price1: 9.04, price2: 8.56, price3: 7.84 },
  { id: 577, name: 'Llave ajustable 10"/250 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll001-002-003-004.jpg'], priceBase: 12, price1: 10.77, price2: 10.15, price3: 9.22 },
  { id: 578, name: 'Llave ajustable 12"/250 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll001-002-003-004.jpg'], priceBase: 18, price1: 16.04, price2: 15.06, price3: 13.59 },
  { id: 579, name: 'Llave ajustable 12"/300 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll004.jpg'], priceBase: 18, price1: 16.04, price2: 15.06, price3: 13.59 },
  { id: 580, name: 'Llave ajustable 6"/150 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll001-002-003-004.jpg'], priceBase: 6, price1: 5.34, price2: 5.02, price3: 4.52 },
  { id: 581, name: 'Llave ajustable 8"/200 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll001-002-003-004.jpg'], priceBase: 8, price1: 7.19, price2: 6.79, price3: 6.19 },
  { id: 582, name: 'Llave Ajustable Mango Dos Colores 10" / 250 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll005-007-008.jpg'], priceBase: 16, price1: 14.39, price2: 13.58, price3: 12.37 },
  { id: 583, name: 'Llave Ajustable Mango Dos Colores 12 "/300mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll005-007-008.jpg'], priceBase: 22, price1: 19.39, price2: 18.09, price3: 16.13 },
  { id: 584, name: 'Llave Ajustable Mango Dos Colores 6" / 150 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll005-007-008.jpg'], priceBase: 9, price1: 8.03, price2: 7.55, price3: 6.82 },
  { id: 585, name: 'Llave Ajustable Mango Dos Colores 8" / 200 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll005-007-008.jpg'], priceBase: 12, price1: 10.67, price2: 10, price3: 9 },
  { id: 586, name: 'Llave Combinada 10mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 2.5, price1: 2.14, price2: 1.97, price3: 1.7 },
  { id: 587, name: 'Llave Combinada 11mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 2.5, price1: 2.16, price2: 1.98, price3: 1.73 },
  { id: 588, name: 'Llave Combinada 12mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 2.5, price1: 2.18, price2: 2.02, price3: 1.78 },
  { id: 589, name: 'Llave Combinada 13mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 3, price1: 2.6, price2: 2.4, price3: 2.1 },
  { id: 590, name: 'Llave Combinada 14mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 3.5, price1: 3.01, price2: 2.76, price3: 2.39 },
  { id: 591, name: 'Llave Combinada 15mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 3.5, price1: 3.05, price2: 2.82, price3: 2.48 },
  { id: 592, name: 'Llave Combinada 17mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll019.png'], priceBase: 4, price1: 3.54, price2: 3.31, price3: 2.97 },
  { id: 593, name: 'Llave Combinada 19mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll020.png'], priceBase: 4, price1: 3.49, price2: 3.24, price3: 2.85 },
  { id: 594, name: 'Llave Combinada 6mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 1.5, price1: 1.29, price2: 1.19, price3: 1.03 },
  { id: 595, name: 'Llave Combinada 7mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 1.5, price1: 1.3, price2: 1.2, price3: 1.05 },
  { id: 596, name: 'Llave Combinada 8mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 2, price1: 1.73, price2: 1.59, price3: 1.39 },
  { id: 597, name: 'Llave Combinada 9mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll011-ll018.png'], priceBase: 2, price1: 1.73, price2: 1.59, price3: 1.39 },
  { id: 598, name: 'Llave Combinada de Rachet 10 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll021.jpg'], priceBase: 4, price1: 3.57, price2: 3.36, price3: 3.03 },
  { id: 599, name: 'Llave Combinada de Rachet 11 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll0211.jpg'], priceBase: 4, price1: 3.57, price2: 3.35, price3: 3.03 },
  { id: 600, name: 'Llave Combinada de Rachet 12 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll022.jpg'], priceBase: 4, price1: 3.64, price2: 3.45, price3: 3.18 },
  { id: 601, name: 'Llave Combinada de Rachet 13 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll023.jpg'], priceBase: 5.5, price1: 4.84, price2: 4.51, price3: 4.02 },
  { id: 602, name: 'Llave Combinada de Rachet 15 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll024.jpg'], priceBase: 8, price1: 6.85, price2: 6.27, price3: 5.41 },
  { id: 603, name: 'Llave Combinada de Rachet 17 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll025.jpg'], priceBase: 8, price1: 7.11, price2: 6.67, price3: 6.01 },
  { id: 604, name: 'Llave Combinada de Rachet 8 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll027.jpg'], priceBase: 4, price1: 3.51, price2: 3.27, price3: 2.9 },
  { id: 605, name: 'Llave Combinada de Rachet 9 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll0201.jpg'], priceBase: 4, price1: 3.53, price2: 3.29, price3: 2.94 },
  { id: 606, name: 'Llave Combinada ratchet Flexible 10mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll028.jpg'], priceBase: 6, price1: 5.3, price2: 4.95, price3: 4.43 },
  { id: 607, name: 'Llave Combinada ratchet Flexible 12mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll029.jpg'], priceBase: 6, price1: 5.31, price2: 4.97, price3: 4.45 },
  { id: 608, name: 'Llave Combinada ratchet Flexible 13mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll031.jpg'], priceBase: 7, price1: 6.16, price2: 5.74, price3: 5.11 },
  { id: 609, name: 'Llave combinada ratchet flexible 14 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll030.jpg'], priceBase: 7.5, price1: 6.61, price2: 6.17, price3: 5.51 },
  { id: 610, name: 'Llave de Extension de Cabeza Flexible 3/8', desc: '', categories: ['herramientas'], images: ['img/productos/ll032.jpg'], priceBase: 8, price1: 7.19, price2: 6.79, price3: 6.18 },
  /*LL-034*/{ id: 611, name: 'Llave de tubo (picoloro) ajustable 8"', desc: '', categories: ['herramientas'], images: ['img/productos/ll034.jpg'], priceBase: 8, price1: 7.13, price2: 6.70, price3: 6.05 },
  { id: 612, name: 'Llave de Tubo 10"/250mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll035-036.jpg'], priceBase: 12, price1: 10.22, price2: 9.33, price3: 8 },
  { id: 613, name: 'Llave de Tubo 12"/250mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll036.png'], priceBase: 16, price1: 13.6, price2: 12.4, price3: 10.61 },
  { id: 614, name: 'Llave de Tubo 8"/200mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll033.jpg'], priceBase: 8, price1: 6.92, price2: 6.38, price3: 5.58 },
  { id: 615, name: 'Llave Elevadora de mango Tipo L 1/2" -250 mm (200901)', desc: '', categories: ['herramientas'], images: ['img/productos/ll040.jpg'], priceBase: 9, price1: 7.66, price2: 7, price3: 6 },
  { id: 616, name: 'Llave Fija Doble Boca 14x15 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll041.jpg'], priceBase: 3, price1: 2.68, price2: 2.52, price3: 2.28 },
  { id: 617, name: 'Llave Fija Doble Boca 16x17 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll042.jpg'], priceBase: 4, price1: 3.54, price2: 3.31, price3: 2.96 },
  { id: 618, name: 'Llave Fija Doble Boca 25x28mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll042.jpg'], priceBase: 4, price1: 3.54, price2: 3.31, price3: 2.96 },
  { id: 619, name: 'Llave Fija Doble Boca 30x32mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll0422.jpg'], priceBase: 4.5, price1: 3.94, price2: 3.66, price3: 3.24 },
  { id: 620, name: 'Llave Fija Doble Boca 6x7 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll042.jpg'], priceBase: 2.5, price1: 2.24, price2: 2.11, price3: 1.92 },          
  /*LL-0401*/{ id: 621, name: 'Llave Fija Doble Boca 6x7 mm', desc: '', categories: ['herramientas'], images: ['img/productos/ll0401.jpg'], priceBase: 2.50, price1: 2.24, price2: 2.11, price3: 1.92 },
  /*LL-044*/{ id: 622, name: 'Llave Rachet', desc: '', categories: ['herramientas'], images: ['img/productos/ll044.jpg'], priceBase: 7, price1: 6.23, price2: 5.85, price3: 5.28 },
  /*ll-046*/{ id: 623, name: 'Llave Ratchet individual 1/2" (72 dientes)', desc: '', categories: ['herramientas'], images: ['img/productos/ll046.jpg'], priceBase: 16, price1: 13.89, price2: 12.84, price3: 11.26 },
  /*ll-050*/{ id: 624, name: 'Llave Ratchet individual 3/8" (72 dientes)', desc: '', categories: ['herramientas'], images: ['img/productos/ll050.jpg'], priceBase: 14, price1: 12.53, price2: 11.79, price3: 10.69 },
  { id: 625, name: 'Llave Ratchet Universal de 7-19mm (1/4"-3/4")', desc: '', categories: ['herramientas'], images: ['img/productos/ll051.jpg'], priceBase: 26, price1: 23.15, price2: 21.72, price3: 19.59 },
  /*ll-052*/{ id: 626, name: 'Llave Universal 9-32 mm 2piezas (191601)', desc: '', categories: ['herramientas'], images: ['img/productos/ll052.jpg'], priceBase: 12, price1: 10.53, price2: 9.79, price3: 8.68 },
  { id: 627, name: 'Llavero portabrocas multicolor (capacidad 12 piezas)', desc: '', categories: ['herramientas'], images: ['img/productos/ll053.jpg'], priceBase: 6, price1: 5.51, price2: 5.27, price3: 4.9 },
  /*lu-001*/{ id: 628, name: 'Lubricante para cables 1L', desc: '', categories: ['herramientas'], images: ['img/productos/lu001.jpg'], priceBase: 20, price1: 18.82, price2: 18.22, price3: 17.34 },
  /*MA-002*/{ id: 629, name: 'Mando Universal a/a 6000c', desc: '', categories: ['herramientas'], images: ['img/productos/ma002.jpg'], priceBase: 6, price1: 5.16, price2: 4.74, price3: 4.10 },
  /*MA-004*/{ id: 630, name: 'Mandril con llave 13 mm (1/2) (630103)', desc: '', categories: ['herramientas'], images: ['img/productos/ma004.jpg'], priceBase: 6, price1: 5.30, price2: 4.95, price3: 4.43 },
  /*MA-005*/{ id: 631, name: 'Mandril con llave taladro 13 mm (1/2) (630104)', desc: '', categories: ['herramientas'], images: ['img/productos/ma005.jpg'], priceBase: 6, price1: 5.42, price2: 5.13, price3: 4.43 },
  /*MA-006*/{ id: 632, name: 'Manguera corrugada de goma para Lavadora ( 15-20 cm) Diam 3 cm', desc: '', categories: ['herramientas'], images: ['img/productos/ma006.jpg'], priceBase: 4, price1: 3.60, price2: 3.40, price3: 3.10 },
  /*MA-007*/{ id: 633, name: 'Manguera corrugada de goma para Lavadora ( 17-30 cm) Diam 2.5 cm', desc: '', categories: ['herramientas'], images: ['img/productos/ma007.png'], priceBase: 4, price1: 3.57, price2: 3.35, price3: 3.02 },
  /*MA-008*/{ id: 634, name: 'Manguera de drenaje interior para unidad evaporadora', desc: '', categories: ['herramientas'], images: ['img/productos/ma008.jpg'], priceBase: 4, price1: 3.51, price2: 3.26, price3: 2.90 },
  /*MA-009*/{ id: 635, name: 'Manguera de Entrada de agua para LAVADORA 1.5 m', desc: '', categories: ['herramientas'], images: ['img/productos/ma009.jpg'], priceBase: 6, price1: 5.51, price2: 5.27, price3: 4.9 },
  /*MA-012*/{ id: 636, name: 'Manguera Drenaje de Lavadora Blanca', desc: '', categories: ['herramientas'], images: ['img/productos/ma012.jpg'], priceBase: 3, price1: 2.70, price2: 2.56, price3: 2.33 },
  { id: 637, name: 'Manguera Salida de agua de Split x Metros', desc: '', categories: ['herramientas'], images: ['img/productos/ma015.png'], priceBase: 1, price1: 0.85, price2: 0.77, price3: 0.66 },
  /*MA-017*/{ id: 638, name: 'Manija S/llave 63x100mm', desc: '', categories: ['herramientas'], images: ['img/productos/ma017.jpg'], priceBase: 15, price1: 13.59, price2: 12.89, price3: 11.84 },
  { id: 639, name: 'Manta protectora de filtro de grafito para soldadura', desc: '', categories: ['refrigeracion','herramientas'], images: ['img/productos/ma018.jpg'], priceBase: 7, price1: 5.99, price2: 5.48, price3: 4.72 },
  { id: 640, name: 'Medidor digital de panel solar ZIBOO FT-2000W', desc: '', categories: ['herramientas'], images: ['img/productos/me005.jpg'], priceBase: 100, price1: 90.66, price2: 85.99, price3: 78.98 },
  /*MI-002*/{ id: 641, name: 'Micrómetro Rango 0-25 mm', desc: '', categories: ['herramientas'], images: ['img/productos/mi002.jpg'], priceBase: 16, price1: 14.51, price2: 13.76, price3: 12.64 },
  { id: 642, name: 'Mini Bomba de Condensado Cowp 110V-220V PR', desc: '', categories: ['refrigeracion'], images: ['img/productos/mi006.jpg'], priceBase: 50, price1: 45.86, price2: 43.79, price3: 40.69 },
  /*MI-003*/{ id: 643, name: 'Mini Kit de Piedra de Fresadora 5Pcs /3mm', desc: '', categories: ['herramientas'], images: ['img/productos/mi003.jpg'], priceBase: 2, price1: 1.73, price2: 1.60, price3: 1.40 },
  /*MI-001*/{ id: 644, name: 'Mini Martillo con Mango Ergonómico (210800)', desc: '', categories: ['refrigeracion'], images: ['img/productos/mi001.jpg'], priceBase: 4, price1: 3.63, price2: 3.45, price3: 3.18 },
  /*MI-005*/{ id: 645, name: 'Mini Medidor de temperatura y humedad para interiores', desc: '', categories: ['herramientas'], images: ['img/productos/mi005.jpg'], priceBase: 4, price1: 3.58, price2: 3.37, price3: 3.06 },
  /*MO-003*/{ id: 646, name: 'Motor Centrifuga Lav.Semi-automática 60W 110v 10MM', desc: '', categories: ['herramientas'], images: ['img/productos/mo003.jpg'], priceBase: 30, price1: 26.57, price2: 24.85, price3: 22.29 },
  /*MO-007*/{id: 647, name: 'Motor Lav.Asiatica 120W/10mm', desc: '', categories: ['herramientas'], images: ['img/productos/mo007.jpg'], priceBase: 45, price1: 40.73, price2: 38.59, price3: 35.38 },
  /*MO-009*/{id: 648, name: 'Motor lavadora Haier 18W 110V/60HZ de 12MM', desc: '', categories: ['herramientas'], images: ['img/productos/mo009.jpg'], priceBase: 40, price1: 38.05, price2: 37.07, price3: 35.61 },
  /*MO-002*/{ id: 649, name: 'Motor Lavadora-Centrifuga Haier 50W 110V/60HZ de 10MM', desc: '', categories: ['herramientas'], images: ['img/productos/mo002.jpg'], priceBase: 40, price1: 35.64, price2: 33.46, price3: 30.19 },
  /*PE-001*/{ id: 650, name: 'Pelador de cable automático 7"/180 mm', desc: '', categories: ['herramientas'], images: ['img/productos/pe001.jpg'], priceBase: 6, price1: 5.40, price2: 5.10, price3: 4.64 },
  { id: 651, name: 'Pesa digital Cowplandt de 40 kg', desc: '', categories: ['herramientas'], images: ['img/productos/pe003.png'], priceBase: 40, price1: 35.9, price2: 33.85, price3: 30.77 },
  { id: 652, name: 'Pie de Rey 5"/Calibre Vernier de 120mm', desc: '', categories: ['herramientas'], images: ['img/productos/pi00123.jpg'], priceBase: 8, price1: 6.84, price2: 6.27, price3: 5.4 },
  { id: 653, name: 'Pie de Rey 6"/Calibre Vernier de 150mm', desc: '', categories: ['herramientas'], images: ['img/productos/pi00123.jpg'], priceBase: 15, price1: 13.55, price2: 12.82, price3: 11.74 },
  { id: 654, name: 'Pie de Rey 8"/Calibre Vernier de 200mm', desc: '', categories: ['herramientas'], images: ['img/productos/pi00123.jpg'], priceBase: 25, price1: 22.85, price2: 21.77, price3: 20.16 },
  { id: 655, name: 'Pintura Spray para Interior/Exterior 450ml Blanco/Blanco Mate', desc: '', categories: ['herramientas'], images: ['img/productos/pi006.jpg'], priceBase: 5, price1: 4.6, price2: 4.4, price3: 4.1 },
  { id: 656, name: 'Pinza de Crimpado hexagonal (30-4 AWG)', desc: '', categories: ['solar','electricas'], images: ['img/productos/pi0121.jpg'], priceBase: 60, price1: 53.87, price2: 50.8, price3: 46.2 },
  { id: 657, name: 'Pinza de Crimpado hexagonal HSC12 16-6 (30-5 AWG)', desc: '', categories: ['electricas'], images: ['img/productos/pi0122.jpg'], priceBase: 50, price1: 50, price2: 50, price3: 50},
  /*PI-013*/{ id: 658, name: 'Pinza de presion de punta larga (autoblocante) 9"/220 mm', desc: '', categories: ['electricas'], images: ['img/productos/pi013.jpg'], priceBase: 12, price1: 10.92, price2: 10.38, price3: 9.58 },
  /*PI-015*/{ id: 659, name: 'Pinza para pelar cables eléctricos 7"/170 mm (140201)', desc: '', categories: ['electricas'], images: ['img/productos/pi015.jpg'], priceBase: 5, price1: 4.50, price2: 4.25, price3: 3.87 },
  /*PI-0164*/{ id: 660, name: 'Pinza pela cable con juego de conectores (8"/200 mm),10-22 AWG (140271)', desc: '', categories: ['electricas'], images: ['img/productos/pi0164.jpg'], priceBase: 20, price1: 17.93, price2: 16.9, price3: 15.34 },
  /*PI-017*/{ id: 661, name: 'Pinza Portaelectrodo Soldar 500amp', desc: '', categories: ['electricas'], images: ['img/productos/pi017.jpg'], priceBase: 14, price1: 12.58, price2: 11.87, price3: 10.81 },
  /*PI-023*/{ id: 662, name: 'Pistola pulverizadora de aire L.V.M.P 600 ml (29-36 psi)', desc: '', categories: ['herramientas'], images: ['img/productos/pi023.jpg'], priceBase: 60, price1: 57.13, price2: 55.70, price3: 53.55 },
  { id: 663, name: 'Porta celular carro a retrovisor', desc: '', categories: ['herramientas'], images: ['img/productos/po001.png'], priceBase: 4, price1: 3.71, price2: 3.57, price3: 3.35 },
  /*PR-001*/{ id: 664, name: 'Presostato CP1-75A14R Cowplandt 1-4 Bar (C-5260)', desc: '', categories: ['refrigeracion'], images: ['img/productos/pr001.jpg'], priceBase: 20, price1: 18.19, price2: 17.28, price3: 15.92 },
  { id: 665, name: 'Presostato CP1-7M716R Cowplandt 0.5-7Bar (C-5259)', desc: '', categories: ['refrigeracion'], images: ['img/productos/pr002.jpg'], priceBase: 18, price1: 16.21, price2: 15.31, price3: 13.96 },
  { id: 666, name: 'Presostato CP5-32M14R Cowplandt 8-30 Bar (C-5444)', desc: '', categories: ['refrigeracion'], images: ['img/productos/pr003.jpg'], priceBase: 20, price1: 18.19, price2: 17.28, price3: 15.92 },
  /*PR-004*/{ id: 667, name: 'Presostato CP5-32M716R Cowplandt 8-30 Bar (C-5255)', desc: '', categories: ['refrigeracion'], images: ['img/productos/pr004.jpg'], priceBase: 18, price1: 16.21, price2: 15.31, price3: 13.96 },
  { id: 668, name: 'Presostato Nev 010-1402 Baja (C-3090)', desc: '', categories: ['refrigeracion'], images: ['img/productos/pr005.jpg'], priceBase: 20, price1: 18.07, price2: 17.11, price3: 15.67 },
  /*PR-0055*/{ id: 669, name: 'Presurizador (Impulsor automatico) 3/4 hp 60 HZ 140 W turbo', desc: '', categories: ['herramientas'], images: ['img/productos/pr0055.jpg'], priceBase: 60, price1: 58.65, price2: 57.97, price3: 56.96 },
  /*PR-006*/{ id: 670, name: 'Probador de circuito automotriz 3x140mm 6v-24v', desc: '', categories: ['herramientas'], images: ['img/productos/pr006.jpg'], priceBase: 2, price1: 1.70, price2: 1.55, price3: 1.33 },
  { id: 671, name: 'Probador digital de voltaje 190mm (12 -250v)', desc: '', categories: ['electricidad'], images: ['img/productos/pr008.jpg'], priceBase: 2.5, price1: 2.24, price2: 2.11, price3: 1.91 },
  /*PR-010*/{ id: 672, name: 'Propano balitas 400 g (para soldar)', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/pr010.jpg'], priceBase: 18, price1: 15.93, price2: 14.90, price3: 13.35 },
  { id: 673, name: 'Protector ajustable-programable de voltaje TOMZN LN 110V 63A 2P(pantalla digital -VA)', desc: '', categories: ['solar'], images: ['img/productos/pr021.jpg'], priceBase: 25, price1: 21.41, price2: 19.62, price3: 16.93 },
  { id: 674, name: 'Protector ajustable-programable de voltaje TOMZN LN 110V 80A 2P(pantalla digital -VA)', desc: '', categories: ['solar'], images: ['img/productos/pr020.jpg'], priceBase: 30, price1: 25.76, price2: 23.63, price3: 20.45 },
  { id: 675, name: 'Protector ajustable-programable de voltaje TOMZN LN 220V 63A 2P(pantalla digital -VA)', desc: '', categories: ['electricas'], images: ['img/productos/pr022.jpg'], priceBase: 28, price1: 24.29, price2: 22.44, price3: 19.65 },
  { id: 676, name: 'Protector ajustable-programable de voltaje TOMZN LN 230V 80A 2P(pantalla digital -VA)', desc: '', categories: ['solar'], images: ['img/productos/pr019.jpg'], priceBase: 30, price1: 25.92, price2: 23.89, price3: 20.83 },
  { id: 677, name: 'Protector Circuito Breaker 220 V 63A Cowplandt', desc: '', categories: ['electricas'], images: ['img/productos/pr011.jpg'], priceBase: 28, price1: 24.86, price2: 23.29, price3: 20.94 },
  { id: 678, name: 'Protector de nevera Estandar 110v 15 amp', desc: '', categories: ['electricas'], images: ['img/productos/pr013.jpg'], priceBase: 9, price1: 7.93, price2: 7.39, price3: 6.59 },
  /*PR-015*/{ id: 679, name: 'Protector de Voltaje 220v negro', desc: '', categories: ['electricas'], images: ['img/productos/pr015.jpg'], priceBase: 18, price1: 15.99, price2: 14.98, price3: 13.48 },
  /*PU-002*/{ id: 680, name: 'Punta de Cincel SDS Plus 9/16"', desc: '', categories: ['herramientas'], images: ['img/productos/pu002.jpg'], priceBase: 3, price1: 2.77, price2: 2.65, price3: 2.48 },
  /*RE-0041*/{ id: 681, name: 'Refrigerante 134a (cilindro 290 gr)', desc: '', categories: ['refrigeracion'], images: ['img/productos/re0041.jpg'], priceBase: 25, price1: 25, price2: 25, price3: 25 },
  /*RE-005*/{ id: 682, name: 'Refrigerante 22a', desc: '', categories: ['refrigeracion'], images: ['img/productos/re005.jpg'], priceBase: 200, price1: 189.47, price2: 184.31, price3: 176.31 },
  /*RE-006*/{ id: 683, name: 'Refrigerante 290a', desc: '', categories: ['refrigeracion'], images: ['img/productos/re006.jpg'], priceBase: 90, price1: 79.93, price2: 74.9, price3: 67.35 },
  /*RE-007*/{ id: 684, name: 'Refrigerante 404a (10.9 kg)', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE007.jpg'], priceBase: 130, price1: 121.86, price2: 117.79, price3: 111.68 },
  /*RE-009*/{ id: 685, name: 'Refrigerante 410a', desc: '', categories: ['refrigeracion'], images: ['img/productos/re009.jpg'], priceBase: 210, price1: 197.4, price2: 191.1, price3: 181.65 },
  /*RE-011*/{ id: 686, name: 'Refrigerante 410a (cilindro 650 g)', desc: '', categories: ['refrigeracion'], images: ['img/productos/re011.jpg'], priceBase: 50, price1: 50, price2: 50, price3: 50 },
  /*RE-012*/{ id: 687, name: 'Refrigerante 417 A', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE012.jpg'], priceBase: 140, price1: 129.20, price2: 123.81, price3: 115.71 },
  /*RE-014*/{ id: 688, name: 'Refrigerante 600a', desc: '', categories: ['refrigeracion'], images: ['img/productos/re014.png'], priceBase: 90, price1: 81.36, price2: 77.04, price3: 70.55 },
  { id: 689, name: 'Refrigerante R32 (cilindro) 3kg', desc: '', categories: ['refrigeracion'], images: ['img/productos/refrigerante r32 3kg.png'], priceBase: 80, price1: 74.8, price2: 72.2, price3: 68.3 },
  /*RE-0151*/{ id: 690, name: 'Refrigerante R32 (cilindro) 9.5kg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re0151.jpg'], priceBase: 120, price1: 106, price2: 99, price3: 88.50 },
  /*RE-0135*/{ id: 691, name: 'Refrigerante R600 (130g)', desc: '', categories: ['refrigeracion'], images: ['img/productos/re0135.jpg'], priceBase: 20, price1: 20, price2: 20, price3: 20 },
  /*RE-016*/{ id: 692, name: 'Regulador de Acetileno 9/16"-18Rh (Entrada:20 bar-Salida:1.5 bar)', desc: '', categories: ['herramientas'], images: ['img/productos/re016.jpg'], priceBase: 25, price1: 22.37, price2: 21.05, price3: 19.08 },
  /*RE-017*/{ id: 693, name: 'Regulador de Oxígeno 9/16"-18Rh (Entrada:150 bar-Salida:12.5 bar)', desc: '', categories: ['herramientas'], images: ['img/productos/re017.jpg'], priceBase: 30, price1: 26.31, price2: 24.46, price3: 21.69 },
  /*RE-018*/{ id: 694, name: 'Relay Capacitivo rc0810 Refrigeracion', desc: '', categories: ['refrigeracion'], images: ['img/productos/re018.jpg'], priceBase: 10, price1: 8.91, price2: 8.37, price3: 7.56 },
  /*RE-019*/{ id: 695, name: 'Relay Capacitivo SPP5 Clima', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE019.jpg'], priceBase: 6, price1: 5.36, price2: 5.04, price3: 4.56 },
  /*RE-021*/{ id: 696, name: 'Relay Corto S-06 1/8 HP 110v Danfoss', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE021.jpg'], priceBase: 2.50, price1: 2.24, price2: 2.11, price3: 1.92 },
  /*RE-022*/{ id: 697, name: 'Relay de Arranque y cap 1/2 - 10Hp 500% SPP6', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE022.jpg'], priceBase: 7, price1: 6.29, price2: 5.94, price3: 5.41 },
  /*RE-023*/{ id: 698, name: 'Relay de estado solido JGX-1D4840A 10A', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE023.jpg'], priceBase: 6.50, price1: 6.08, price2: 5.87, price3: 5.56 },
  { id: 699, name: 'Relay de Estado Solido JTSSR 40A', desc: '', categories: ['refrigeracion'], images: ['img/productos/re024.jpg'], priceBase: 7, price1: 6.39, price2: 6.09, price3: 5.64 },
  /*RE-025*/{ id: 700, name: 'Relay de Tarjeta de Split 12V 20A', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE025.jpg'], priceBase: 4, price1: 3.52, price2: 3.27, price3: 2.91 },
  /*RE-026*/{ id: 701, name: 'Relay de Tarjeta de Split 12V 25A', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE026.jpg'], priceBase: 4, price1: 3.62, price2: 3.43, price3: 3.14 },
  /*RE-027*/{ id: 702, name: 'Relay Fan /Arranque C90-370 18A 24V C-2480', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE027.jpg'], priceBase: 7, price1: 6.22, price2: 5.83, price3: 5.24 },
  /*RE-028*/{ id: 703, name: 'Relay Fan /Arranque C90-380 18A 24V C-2479', desc: '', categories: ['refrigeracion'], images: ['img/productos/RE028.jpg'], priceBase: 7, price1: 6.31, price2: 5.97, price3: 5.45 },
  /*RE-030*/{ id: 704, name: 'Relay Negro PTC 4 Terminales 1/2', desc: '', categories: ['refrigeracion'], images: ['img/productos/re030.jpg'], priceBase: 1.5, price1: 1.31, price2: 1.22, price3: 1.08 },
  /*RE-031*/{ id: 705, name: 'Relay Negro PTC 4 Terminales 1/3', desc: '', categories: ['refrigeracion'], images: ['img/productos/re031.jpg'], priceBase: 1.5, price1: 1.31, price2: 1.22, price3: 1.08 },
  /*RE-032*/{ id: 706, name: 'Relay Nev /Arranque 1/2 hp CRP-12 C-8737', desc: '', categories: ['refrigeracion'], images: ['img/productos/re032.jpg'], priceBase: 1.60, price1: 1.44, price2: 1.36, price3: 1.24 },
  /*RE-033*/{ id: 707, name: 'Relay Nev /Arranque 1/3 hp CRP-13 C-2482', desc: '', categories: ['refrigeracion'], images: ['img/productos/re033.jpg'], priceBase: 1.65, price1: 1.49, price2: 1.41, price3: 1.28 },
  /*RE-034*/{ id: 708, name: 'Relay Nev /Arranque 1/5HP CRP-5 C-1626', desc: '', categories: ['refrigeracion'], images: ['img/productos/re034.jpg'], priceBase: 1.80, price1: 1.61, price2: 1.52, price3: 1.38 },
  /*RE-035*/{ id: 709, name: 'Relay Nev /Arranque 1/8 hp CRP-18 C-1628', desc: '', categories: ['refrigeracion'], images: ['img/productos/re035.jpg'], priceBase: 1.10, price1: 0.99, price2: 0.93, price3: 0.84 },
  /*RE-036*/{ id: 710, name: 'Relay Potencial QRP-63 P/Comp 110v C-2473', desc: '', categories: ['refrigeracion'], images: ['img/productos/re036.jpg'], priceBase: 8, price1: 7.29, price2: 6.93, price3: 6.40 },
  /*RE-037*/{ id: 711, name: 'Relay Potencial QRP-64 P/Comp 220v C-2474', desc: '', categories: ['refrigeracion'], images: ['img/productos/re037.jpg'], priceBase: 8, price1: 7.28, price2: 6.92, price3: 6.39},
  /*RE-040*/{ id: 712, name: 'Relay Universal 1/12 a 1/2hp 4t IC4 Carmelita', desc: '', categories: ['herramientas'], images: ['img/productos/re040.jpg'], priceBase: 1.50, price1: 1.30, price2: 1.20, price3: 1.05 },
  /*RE-041*/{ id: 713, name: 'Reloj de alta r410 800 psi', desc: '', categories: ['herramientas'], images: ['img/productos/re041.jpg'], priceBase: 6, price1: 5.29, price2: 4.94, price3: 4.41 },
  /*RE-042*/{ id: 714, name: 'Reloj de baja r410 500 psi', desc: '', categories: ['herramientas'], images: ['img/productos/re042.jpg'], priceBase: 6, price1: 5.27, price2: 4.91, price3: 4.36 },
  /*RE-044*/{ id: 715, name: 'Remachadora manual cabeza rotativa 360 °(11.5"/290 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/re044.jpg'], priceBase: 18, price1: 16.24, price2: 15.36, price3: 14.04 },
  /*RE-045*/{ id: 716, name: 'Remachadora manual con repuesto 10"/250 mm (60 piezas)', desc: '', categories: ['herramientas'], images: ['img/productos/re045.jpg'], priceBase: 14, price1: 12.57, price2: 11.86, price3: 10.79 },
  /*RE-046*/{ id: 717, name: 'Remachadora manual de aluminio 10"/250mm', desc: '', categories: ['herramientas'], images: ['img/productos/re046.jpg'], priceBase: 14, price1: 12.67, price2: 12.01, price3: 11.01 },
  /*RE-047*/{ id: 718, name: 'Remache 1/8 " x1/4" (50 piezas)', desc: '', categories: ['herramientas'], images: ['img/productos/re047.jpg'], priceBase: 1.20, price1: 1.07, price2: 1.00, price3: 0.90 },
  /*RE-048*/{ id: 719, name: 'Remache 3/16 " x 1/2" (50 piezas)', desc: '', categories: ['herramientas'], images: ['img/productos/re048.jpg'], priceBase: 1.50, price1: 1.33, price2: 1.25, price3: 1.13 },
  /*RE-049*/{ id: 720, name: 'Remache 5/32 " x 3/8" (50 piezas)', desc: '', categories: ['herramientas'], images: ['img/productos/re049.jpg'], priceBase: 1.20, price1: 1.06, price2: 0.99, price3: 0.88 },
  /*RE-053*/{ id: 721, name: 'Resistencia Cocina Electrica 1000W 110v (3 vueltas)', desc: '', categories: ['herramientas'], images: ['img/productos/re053.jpg'], priceBase: 3.58, price1: 3.42, price2: 3.22, price3: 2.94 },
  { id: 722, name: 'Resistencia de cristal 10 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 6, price1: 5.32, price2: 4.99, price3: 4.48 },
  { id: 723, name: 'Resistencia de cristal 11 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 6, price1: 5.3, price2: 4.95, price3: 4.42 },
  { id: 724, name: 'Resistencia de cristal 12 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 6, price1: 5.26, price2: 4.89, price3: 4.34 },
  { id: 725, name: 'Resistencia de cristal 13 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 6, price1: 5.28, price2: 4.92, price3: 4.39 },
  { id: 726, name: 'Resistencia de cristal 14 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 6, price1: 5.26, price2: 4.89, price3: 4.34 },
  { id: 727, name: 'Resistencia de cristal 15 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 6, price1: 5.29, price2: 4.93, price3: 4.4 },
  { id: 728, name: 'Resistencia de cristal 16 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 6, price1: 5.42, price2: 5.14, price3: 4.71 },
  { id: 729, name: 'Resistencia de cristal 18 pg', desc: '', categories: ['refrigeracion'], images: ['img/productos/re054-re061.jpg'], priceBase: 8, price1: 7.03, price2: 6.55, price3: 5.83 },
  /*RE-063*/{ id: 730, name: 'Resistencia de metal M-40 Mabe 280 watt-120 V 16 pg', desc: '', categories: ['herramientas'], images: ['img/productos/re063.jpg'], priceBase: 8, price1: 6.83, price2: 6.24, price3: 5.36 },
  { id: 731, name: 'Rodamiento 6000 2rs Ventilador 26x10mm', desc: '', categories: ['herramientas'], images: ['img/productos/ro001.jpg'], priceBase: 1.2, price1: 1.06, price2: 0.99, price3: 0.88 },
  { id: 732, name: 'Rodamiento 608 zz Para Impresoras 3d, Patines y Scooters', desc: '', categories: ['herramientas'], images: ['img/productos/ro002.jpg'], priceBase: 0.7, price1: 0.63, price2: 0.59, price3: 0.54 },
  { id: 733, name: 'Rodamiento 608.2rs', desc: '', categories: ['herramientas'], images: ['img/productos/ro003.jpg'], priceBase: 1, price1: 0.87, price2: 0.81, price3: 0.71 },
  { id: 734, name: 'Rodamiento 6200 Ventilador 30x10mm', desc: '', categories: ['herramientas'], images: ['img/productos/ro004.jpg'], priceBase: 1.1, price1: 0.94, price2: 0.86, price3: 0.75 },
  /*RO-007*/{ id: 735, name: 'Rodamiento 6205 Lavadora (Gira 1 sentido)', desc: '', categories: ['herramientas'], images: ['img/productos/ro007.jpg'], priceBase: 8.50, price1: 7.73, price2: 7.35, price3: 6.78 },
  /*RO-008*/{ id: 736, name: 'Rodamiento 6205 Lavadora (Gira 2 sentido)', desc: '', categories: ['herramientas'], images: ['img/productos/ro008.jpg'], priceBase: 6, price1: 5.27, price2: 4.90, price3: 4.35 },
  { id: 737, name: 'Rollo de tuberia 1/4 15m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ro010.jpg'], priceBase: 65, price1: 65, price2: 65, price3: 65 },
  { id: 738, name: 'Rollo de tuberia 3/8 15m', desc: '', categories: ['refrigeracion'], images: ['img/productos/ro010.jpg'], priceBase: 85, price1: 85, price2: 85, price3: 85 },
  /*SA-002*/{ id: 739, name: 'Sargento Tipo C 150 mm/6 (290403)', desc: '', categories: ['herramientas'], images: ['img/productos/sa002.jpg'], priceBase: 9, price1: 8.13, price2: 7.69, price3: 7.03 },
  /*SA-001*/{ id: 740, name: 'Sargento Tipo C 75 mm/3 (290401)', desc: '', categories: ['herramientas'], images: ['img/productos/sa001.jpg'], priceBase: 5, price1: 4.50, price2: 4.25, price3: 3.88 },
  /*SE-003*/{ id: 741, name: 'Sellador de Fugas para sistemas de Refrigeracion 60ml', desc: '', categories: ['refrigeracion'], images: ['img/productos/se003.jpg'], priceBase: 60, price1: 54.83, price2: 52.24, price3: 48.36 },
  /*SE-004*/{ id: 742, name: 'Sellador de fugas para sistemas de refrigeracion jeringa con 7.5 ml', desc: '', categories: ['refrigeracion'], images: ['img/productos/se004.jpg'], priceBase: 6, price1: 5.36, price2: 5.04, price3: 4.55 },
  { id: 743, name: 'Sellador de Gotera Multi Uso -Negro-400ml Q7', desc: '', categories: ['herramientas'], images: ['img/productos/se005.jpg'], priceBase: 5, price1: 4.38, price2: 4.07, price3: 3.6 },
  /*se-006*/{ id: 744, name: 'Sensor Air Cooper 15K', desc: '', categories: ['herramientas'], images: ['img/productos/se006.jpg'], priceBase: 3, price1: 2.60, price2: 2.40, price3: 2.10 },
  /*se-007*/{ id: 745, name: 'Sensor Air Copper 20 K', desc: '', categories: ['herramientas'], images: ['img/productos/se007.jpg'], priceBase: 2, price1: 1.72, price2: 1.59, price3: 1.38 },
  /*se-008*/{ id: 746, name: 'Sensor Daikin 20K', desc: '', categories: ['herramientas'], images: ['img/productos/se008.jpg'], priceBase: 2, price1: 1.72, price2: 1.59, price3: 1.37 },
  /*se-011*/{ id: 747, name: 'Sensor de ambiente 10 k 25c', desc: '', categories: ['herramientas'], images: ['img/productos/se011.jpg'], priceBase: 3, price1: 2.57, price2: 2.35, price3: 2.03 },
  /*se-013*/{ id: 748, name: 'Sensor de ambiente 15k 25c', desc: '', categories: ['herramientas'], images: ['img/productos/se013.jpg'], priceBase: 3, price1: 2.67, price2: 2.51, price3: 2.26 },
  /*se-014*/{ id: 749, name: 'Sensor de ambiente 20k', desc: '', categories: ['herramientas'], images: ['img/productos/se014.jpg'], priceBase: 3, price1: 2.68, price2: 2.52, price3: 2.28 },
  /*se-009*/{ id: 750, name: 'Sensor de ambiente 5 k 25c', desc: '', categories: ['herramientas'], images: ['img/productos/se009.jpg'], priceBase: 3, price1: 2.56, price2: 2.35, price3: 2.02 },
  /*SE-016*/{ id: 751, name: 'Sensor de pozo 10 k', desc: '', categories: ['herramientas'], images: ['img/productos/se016.jpg'], priceBase: 3, price1: 2.71, price2: 2.57, price3: 2.35 },
  /*SE-017*/{ id: 752, name: 'Sensor de pozo 15 k', desc: '', categories: ['herramientas'], images: ['img/productos/se017.jpg'], priceBase: 3, price1: 2.56, price2: 2.34, price3: 2.01 },
  /*SE-018*/{ id: 753, name: 'Sensor de pozo 20 k', desc: '', categories: ['herramientas'], images: ['img/productos/se018.jpg'], priceBase: 3, price1: 2.58, price2: 2.36, price3: 2.05 },
  /*SE-015*/{ id: 754, name: 'Sensor de pozo 5 k', desc: '', categories: ['herramientas'], images: ['img/productos/se015.jpg'], priceBase: 3, price1: 2.52, price2: 2.28, price3: 1.92 },
  /*SE-020*/{ id: 755, name: 'Sensor doble punta 5 k-10k LG 22140', desc: '', categories: ['herramientas'], images: ['img/productos/se020.jpg'], priceBase: 3, price1: 2.59, price2: 2.39, price3: 2.08 },
  /*SE-021*/{ id: 756, name: 'Sensor doble punta 8,9, 10 k', desc: '', categories: ['herramientas'], images: ['img/productos/se021.jpg'], priceBase: 3, price1: 2.63, price2: 2.44, price3: 2.16 },
  /*SE-025*/{ id: 757, name: 'Sensor Gree 15K', desc: '', categories: ['herramientas'], images: ['img/productos/se025.jpg'], priceBase: 2, price1: 1.77, price2: 1.66, price3: 1.49 },
  /*SE-026*/{ id: 758, name: 'Sensor LG Room Punta Negra 10K -22141', desc: '', categories: ['herramientas'], images: ['img/productos/SE026.jpg'], priceBase: 2, price1: 1.73, price2: 1.60, price3: 1.40 },
  /*SE-028*/{ id: 759, name: 'Sensor Panasonic 10K', desc: '', categories: ['herramientas'], images: ['img/productos/SE028.jpg'], priceBase: 3, price1: 2.59, price2: 2.39, price3: 2.08 },
  /*SE-032*/{ id: 760, name: 'Sensor Refrigerador WP 2,7 Blanco', desc: '', categories: ['herramientas'], images: ['img/productos/SE032.jpg'], priceBase: 3, price1: 2.60, price2: 2.41, price3: 2.11 },
  /*SE-035*/{ id: 761, name: 'Sensor Universal Punta Negra 12K', desc: '', categories: ['herramientas'], images: ['img/productos/SE035.jpg'], priceBase: 3, price1: 2.60, price2: 2.40, price3: 2.10 },
  { id: 762, name: 'Set clip para cables blanco/negro medidas varias 60 PZAS', desc: '', categories: ['herramientas'], images: ['img/productos/se037.jpg'], priceBase: 2, price1: 1.82, price2: 1.72, price3: 1.59 },
  { id: 763, name: 'Sierra Corona para copa bimetálica HSS 19mm (3/4")', desc: '', categories: ['herramientas'], images: ['img/productos/si001.png'], priceBase: 3.8, price1: 3.43, price2: 3.25, price3: 2.97 },
  { id: 764, name: 'Sierra Corona para copa bimetálica HSS 20mm (25/32")', desc: '', categories: ['herramientas'], images: ['img/productos/si002.png'], priceBase: 4.1, price1: 3.69, price2: 3.48, price3: 3.18 },
  { id: 765, name: 'Sierra Corona para copa bimetálica HSS 22mm (7/8")', desc: '', categories: ['herramientas'], images: ['img/productos/si003.png'], priceBase: 4.1, price1: 3.59, price2: 3.34, price3: 2.96 },
  { id: 766, name: 'Sierra Corona para copa bimetálica HSS 25mm (1")', desc: '', categories: ['herramientas'], images: ['img/productos/si004.png'], priceBase: 4.2, price1: 3.73, price2: 3.49, price3: 3.13 },
  { id: 767, name: 'Sierra Corona para copa bimetálica HSS 29mm (1-1/8")', desc: '', categories: ['herramientas'], images: ['img/productos/si005.png'], priceBase: 4.2, price1: 3.78, price2: 3.57, price3: 3.25 },
  { id: 768, name: 'Sierra Corona para copa bimetálica HSS 32mm (1/4")', desc: '', categories: ['herramientas'], images: ['img/productos/si006.png'], priceBase: 6, price1: 5.28, price2: 4.92, price3: 4.38 },
  { id: 769, name: 'Sierra Corona para copa bimetálica HSS 35mm (1-3/8")', desc: '', categories: ['herramientas'], images: ['img/productos/si007.png'], priceBase: 6.5, price1: 5.72, price2: 5.33, price3: 4.74 },
  { id: 770, name: 'Sierra Corona para copa bimetálica HSS 44mm (1-3/4")', desc: '', categories: ['herramientas'], images: ['img/productos/si009.png'], priceBase: 8, price1: 7.06, price2: 6.58, price3: 5.87 },
  { id: 771, name: 'Sierra Corona para copa bimetálica HSS 51mm (2")', desc: '', categories: ['herramientas'], images: ['img/productos/si010.png'], priceBase: 9, price1: 7.95, price2: 7.43, price3: 6.64 },
  { id: 772, name: 'Silicona Multiuso -Negra-85 G-Q7', desc: '', categories: ['herramientas'], images: ['img/productos/si011.jpg'], priceBase: 1.8, price1: 1.57, price2: 1.45, price3: 1.28 },
  { id: 773, name: 'Soporte magnetico multiuso para telefono giratorio 360° ,plegable y y extensible', desc: '', categories: [''], images: ['img/productos/so001.jpg'], priceBase: 8, price1: 6.83, price2: 6.24, price3: 5.36 },
  { id: 774, name: 'Supresores de sobretensión DC 1000 V 3.6kv', desc: '', categories: ['solar'], images: ['img/productos/su001.jpg'], priceBase: 18, price1: 16.11, price2: 15.16, price3: 13.75 },
  { id: 775, name: 'Switch Incendido Automático 4 Via-125A 230V TOMZN', desc: '', categories: ['electricidad'], images: ['img/productos/sw003.jpg'], priceBase: 80, price1: 71.09, price2: 66.63, price3: 59.95 },
  { id: 776, name: 'Taladro de Impacto 13mm (1/2")-600W 5amp', desc: '', categories: ['herramientas'], images: ['img/productos/ta002.jpg'], priceBase: 50, price1: 45.84, price2: 43.76, price3: 40.63 },
  { id: 777, name: 'Tapas de cable eléctrico azul 22-14 AWG', desc: '', categories: ['electricidad'], images: ['img/productos/ta012.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.05 },
  { id: 778, name: 'Tapas de cable eléctrico gris 22-16 AWG', desc: '', categories: ['electricidad'], images: ['img/productos/ta013.jpg'], priceBase: 0.04, price1: 0.04, price2: 0.03, price3: 0.03 },
  { id: 779, name: 'Tapas de cable eléctrico rojo 18-10 AWG', desc: '', categories: ['electricidad'], images: ['img/productos/ta014.jpg'], priceBase: 0.1, price1: 0.09, price2: 0.08, price3: 0.08 },
  /*TA-018*/{ id: 780, name: 'Tarjeta p/adaptar compresor CONV en refrigerador INVERTER relay(12V-10A) se activa de 2-12V', desc: '', categories: ['electricidad','herramientas'], images: ['img/productos/ta018.jpg'], priceBase: 4, price1: 3.46, price2: 3.18, price3: 2.77 },
  /*TA-020*/{ id: 781, name: 'Tarjeta p/adaptar compresor CONV en refrigerador INVERTER relay(12V-10A) se activa de 2-12V', desc: '', categories: ['herramientas'], images: ['img/productos/ta020.jpg'], priceBase: 25, price1: 22.04, price2: 20.56, price3: 18.34 },
  { id: 782, name: 'Tarjeta Refrigerador Mabe 225D7291G006', desc: '', categories: ['refrigeracion'], images: ['img/productos/ta019.jpg'], priceBase: 35, price1: 31.66, price2: 29.99, price3: 27.48 },
  { id: 783, name: 'Tee de cobre 3/4"', desc: '', categories: ['refrigeracion'], images: ['img/productos/te001.jpg'], priceBase: 2.5, price1: 2.17, price2: 2.01, price3: 1.76 },
  { id: 784, name: 'Tee de cobre 5/8"', desc: '', categories: ['refrigeracion'], images: ['img/productos/te001.jpg'], priceBase: 2, price1: 1.73, price2: 1.6, price3: 1.4 },
  { id: 785, name: 'Tee de cobre 7/8"', desc: '', categories: ['refrigeracion'], images: ['img/productos/te001.jpg'], priceBase: 2.5, price1: 2.34, price2: 2.25, price3: 2.13 },
  /*TE-005*/{ id: 786, name: 'Termico 110v 1/2 hp', desc: '', categories: ['refrigeracion'], images: ['img/productos/TE005.jpg'], priceBase: 1.80, price1: 1.54, price2: 1.41, price3: 1.22 },
  /*TE-006*/{ id: 787, name: 'Termico 110v 1/3 hp', desc: '', categories: ['refrigeracion'], images: ['img/productos/te006.jpg'], priceBase: 1.80, price1: 1.55, price2: 1.43, price3: 1.24 },
  /*TE-007*/{ id: 788, name: 'Termico 110v 1/4 hp', desc: '', categories: ['refrigeracion'], images: ['img/productos/te007.jpg'], priceBase: 1.80, price1: 1.55, price2: 1.42, price3: 1.24 },
  /*TE-008*/{ id: 789, name: 'Termico 110v 1/5 hp', desc: '', categories: ['refrigeracion'], images: ['img/productos/te008.jpg'], priceBase: 1.80, price1: 1.53, price2: 1.40, price3: 1.20 },
  /*TE-009*/{ id: 790, name: 'Termico 110v 1/6 hp', desc: '', categories: ['refrigeracion'], images: ['img/productos/te009.jpg'], priceBase: 1.50, price1: 1.29, price2: 1.18, price3: 1.02 },
  /*TE-012*/{ id: 791, name: 'Termico Nev .PTC Universal 4 TM 1/4hp', desc: '', categories: ['refrigeracion'], images: ['img/productos/TE012.jpg'], priceBase: 2, price1: 1.70, price2: 1.55, price3: 1.32 },
  { id: 792, name: 'Termico Universal Rotativo 12000 btu 110V', desc: '', categories: ['refrigeracion'], images: ['img/productos/te015.jpg'], priceBase: 2, price1: 1.7, price2: 1.56, price3: 1.34 },
  { id: 793, name: 'Termico Universal Rotativo Protector 36000 Btu A.A 110V', desc: '', categories: ['refrigeracion'], images: ['img/productos/te019.jpg'], priceBase: 2, price1: 1.7, price2: 1.55, price3: 1.32 },
  /*TE-024*/{ id: 794, name: 'Terminal Amarillo Hembra Estandar con Extension', desc: '', categories: ['herramientas'], images: ['img/productos/te024.jpg'], priceBase: 0.15, price1: 0.13, price2: 0.12, price3: 0.10 },
  /*TE-025*/{ id: 795, name: 'Terminal Amarillo Hembra Recta 12-10a', desc: '', categories: ['herramientas'], images: ['img/productos/te025.jpg'], priceBase: 0.10, price1: 0.09, price2: 0.08, price3: 0.07 },
  /*TE-021*/{ id: 796, name: 'Terminal Anillo 3/16 Azul 16-14AWG', desc: '', categories: ['herramientas'], images: ['img/productos/te021.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  /*TE-027*/{ id: 797, name: 'Terminal Azul Estandar', desc: '', categories: ['herramientas'], images: ['img/productos/TE027.jpg'], priceBase: 0.10, price1: 0.08, price2: 0.08, price3: 0.06 },
  /*TE-028*/{ id: 798, name: 'Terminal Azules Hembra Estandar con Extension', desc: '', categories: ['herramientas'], images: ['img/productos/te028.jpg'], priceBase: 0.15, price1: 0.13, price2: 0.12, price3: 0.10 },
  { id: 799, name: 'Terminal conector de cobre para baterias con termoretractil 1 0 AWG 3/8 (M10) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te0406.jpg'], priceBase: 2.5, price1: 2.25, price2: 2.13, price3: 1.94 },
  { id: 800, name: 'Terminal conector de cobre para baterias con termoretractil 1 0 AWG 5/16 (M8) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te0402.jpg'], priceBase: 2.5, price1: 2.27, price2: 2.15, price3: 1.98 },
  { id: 801, name: 'Terminal conector de cobre para baterias con termoretractil 1 AWG 3/8 (M10) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te0405.jpg'], priceBase: 2.2, price1: 1.98, price2: 1.88, price3: 1.71 },
  { id: 802, name: 'Terminal conector de cobre para baterias con termoretractil 1 AWG 5/16 (M8) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te 0401.jpg'], priceBase: 2.2, price1: 1.97, price2: 1.86, price3: 1.69 },
  { id: 803, name: 'Terminal conector de cobre para baterias con termoretractil 2 0 AWG 3/8 (M10) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te0408.jpg'], priceBase: 4, price1: 3.66, price2: 3.49, price3: 3.24 },
  { id: 804, name: 'Terminal conector de cobre para baterias con termoretractil 2 0 AWG 5/16 (M8) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te0404.jpg'], priceBase: 4, price1: 3.66, price2: 3.48, price3: 3.23 },
  { id: 805, name: 'Terminal conector de cobre para baterias con termoretractil 2 AWG 3/8 (M10) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te0407.jpg'], priceBase: 2.2, price1: 1.96, price2: 1.84, price3: 1.66 },
  { id: 806, name: 'Terminal conector de cobre para baterias con termoretractil 2 AWG 5/16 (M8) x u', desc: '', categories: ['electricidad','solar'], images: ['img/productos/te0403.jpg'], priceBase: 2.2, price1: 1.96, price2: 1.85, price3: 1.67 },
  /*TE-031*/{ id: 807, name: 'Terminal Empalme Tope Azul 16-14AWG', desc: '', categories: ['herramientas'], images: ['img/productos/te031.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  /*TE-029*/{ id: 808, name: 'Terminal Empalme Tope Rojo 22-16AWG', desc: '', categories: ['herramientas'], images: ['img/productos/te029.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  /*TE-032*/{ id: 809, name: 'Terminal Hemb Rec Ais /NY250 Trans 16-14AWG', desc: '', categories: ['herramientas'], images: ['img/productos/te032.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.05 },
  /*TE-033*/{ id: 810, name: 'Terminal Laton Macho/Plano 250 16-14A', desc: '', categories: ['herramientas'], images: ['img/productos/te033.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  /*TE-034*/{ id: 811, name: 'Terminal Macho Pla Ais/Ny250 Rojo 22-16AWG', desc: '', categories: ['herramientas'], images: ['img/productos/te034.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  { id: 812, name: 'Terminal Macho Redon/Amr 195 12-10 AWG 100', desc: '', categories: ['electrica'], images: ['img/productos/te0261.jpg'], priceBase: 0.08, price1: 0.07, price2: 0.06, price3: 0.06 },
  /*TE-035*/{ id: 813, name: 'Terminal Rojo Hembra Estandar (4,8 mm)', desc: '', categories: ['herramientas'], images: ['img/productos/te035.jpg'], priceBase: 0.15, price1: 0.13, price2: 0.12, price3: 0.11 },
  { id: 814, name: 'Terminal Rojo Hembra Estandar (6,3 mm)', desc: '', categories: ['electricidad'], images: ['img/productos/te036.jpg'], priceBase: 0.15, price1: 0.13, price2: 0.11, price3: 0.1 },
  { id: 815, name: 'Terminal Rojo Hembra Estandar con Extension', desc: '', categories: ['electricidad'], images: ['img/productos/te037.jpg'], priceBase: 0.15, price1: 0.13, price2: 0.12, price3: 0.1 },
  { id: 816, name: 'Terminales de crimpado tubulares E 10-08 (18 AWG-1mm)', desc: '', categories: ['solar','electricas'], images: ['img/productos/terminal redondo 18awg.jpg'], priceBase: 0.05, price1: 0.04, price2: 0.04, price3: 0.03 },
  /*TE-0377*/{ id: 817, name: 'Terminales de crimpado tubulares E 10-08 (18 AWG-1mm) rojo', desc: '', categories: ['herramientas'], images: ['img/productos/te0377.jpg'], priceBase: 0.05, price1: 0.04, price2: 0.04, price3: 0.03 },
  /*TE-0372*/{ id: 818, name: 'Terminales de crimpado tubulares E 10-12 (8 AWG-10 mm) rojo', desc: '', categories: ['herramientas'], images: ['img/productos/te0372.jpg'], priceBase: 0.10, price1: 0.09, price2: 0.08, price3: 0.07 },
  { id: 819, name: 'Terminales de crimpado tubulares E 15-08 (16 AWG-1.5 mm)', desc: '', categories: ['solar','electricas', 'herramientas'], images: ['img/productos/terminal redondo 16awg.jpg'], priceBase: 0.05, price1: 0.04, price2: 0.04, price3: 0.03 },
  /*TE-0376*/{ id: 820, name: 'Terminales de crimpado tubulares E 15-08 (16 AWG-1.5 mm) negro', desc: '', categories: ['herramientas'], images: ['img/productos/te0376.jpg'], priceBase: 0.05, price1: 0.04, price2: 0.04, price3: 0.03 },
  { id: 821, name: 'Terminales de crimpado tubulares E 16-12 (6 AWG-16 mm)', desc: '', categories: ['solar','electricas'], images: ['img/productos/terminal redondo 6awg.jpg'], priceBase: 0.12, price1: 0.1, price2: 0.09, price3: 0.08 },
  /*TE-0371*/{ id: 822, name: 'Terminales de crimpado tubulares E 16-12 (6 AWG-16 mm) azul', desc: '', categories: ['herramientas'], images: ['img/productos/te0371.jpg'], priceBase: 0.12, price1: 0.10, price2: 0.09, price3: 0.08 },
  /*TE-0375*/{ id: 823, name: 'Terminales de crimpado tubulares E 25-08 (14 AWG-2.5 mm) azul', desc: '', categories: ['herramientas'], images: ['img/productos/te0375.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  { id: 824, name: 'Terminales de crimpado tubulares E 40-09 (12 AWG-4 mm)', desc: '', categories: ['solar','electricas'], images: ['img/productos/terminal redondo 12awg.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  /*TE-0374*/{ id: 825, name: 'Terminales de crimpado tubulares E 40-09 (12 AWG-4 mm) gris', desc: '', categories: ['herramientas'], images: ['img/productos/te0374.jpg'], priceBase: 0.06, price1: 0.05, price2: 0.05, price3: 0.04 },
  { id: 826, name: 'Terminales de crimpado tubulares E 60-12 (10 AWG-6 mm)', desc: '', categories: ['solar','electricas'], images: ['img/productos/terminal redondo 10awg.jpg'], priceBase: 0.1, price1: 0.08, price2: 0.08, price3: 0.06 },
  /*TE-0373*/{ id: 827, name: 'Terminales de crimpado tubulares E 60-12 (10 AWG-6 mm) amarillo', desc: '', categories: ['herramientas'], images: ['img/productos/te0373.jpg'], priceBase: 0.10, price1: 0.09, price2: 0.08, price3: 0.07 },
  { id: 828, name: 'Terminales de crimpado tubulares E 75-08 (20 AWG-0.75mm)', desc: '', categories: ['solar','electricas'], images: ['img/productos/terminal redondo 20awg.jpg'], priceBase: 0.05, price1: 0.04, price2: 0.04, price3: 0.03 },
  /*TE-0378*/{ id: 829, name: 'Terminales de crimpado tubulares E 75-08 (20 AWG-0.75mm) gris', desc: '', categories: ['herramientas'], images: ['img/productos/te0378.jpg'], priceBase: 0.05, price1: 0.04, price2: 0.04, price3: 0.03 },
  /*TE-038*/{ id: 830, name: 'Termómetro Digital T/Lapiz -50/300 c', desc: '', categories: ['herramientas'], images: ['img/productos/te038.jpg'], priceBase: 7, price1: 6.29, price2: 5.94, price3: 5.41 },
  { id: 831, name: 'Termómetro Infrarrojo Laser HYTAIS TS600 (-50 °C -600°C)', desc: '', categories: ['refrigeracion'], images: ['img/productos/term inf.png'], priceBase: 20, price1: 17.7, price2: 16.55, price3: 14.82 },
  /*TE-041*/{ id: 832, name: 'Termostato aire acondicionado de ventana', desc: '', categories: ['refrigeracion'], images: ['img/productos/te041.jpg'], priceBase: 5, price1: 4.37, price2: 4.06, price3: 3.59 },
  /*TE-042*/{ id: 833, name: 'Termostato cava cuarto F2000 Cowplandt', desc: '', categories: ['refrigeracion'], images: ['img/productos/te042.jpg'], priceBase: 6, price1: 5.33, price2: 5.00, price3: 4.50 },
  /*TE-045*/{ id: 834, name: 'Termostato Congelacion K50P1126 de -24.5 a -9.5 grados', desc: '', categories: ['herramientas'], images: ['img/productos/te045.jpg'], priceBase: 8, price1: 6.85, price2: 6.28, price3: 5.42 },
  { id: 835, name: 'Termostato Horno 300 grados ( control de temperatura para horno de 300 grados) 250 V-16 A', desc: '', categories: ['refrigeracion'], images: ['img/productos/te054.jpg'], priceBase: 10, price1: 8.87, price2: 8.3, price3: 7.45 },
  { id: 836, name: 'Termostato k59-Q2800 Original Refrig. Haier', desc: '', categories: ['herramientas'], images: ['img/productos/te049.png'], priceBase: 10, price1: 8.85, price2: 8.27, price3: 7.41 },
  /*TE-050*/{ id: 837, name: 'Termostato P/Calentador monofásico 250/20 A-trifásico 380V/15A 30°-70°C', desc: '', categories: ['herramientas'], images: ['img/productos/te050.jpg'], priceBase: 4, price1: 3.54, price2: 3.31, price3: 2.97 },
  /*TE-051*/{ id: 838, name: 'Termostato Ref Doble temp k59L1102 de -26 a 3,5 grados', desc: '', categories: ['refrigeracion'], images: ['img/productos/te051.jpg'], priceBase: 5, price1: 4.45, price2: 4.18, price3: 3.77 },
  /*TE-052*/{ id: 839, name: 'Termostato Refrigerador K50P1125 de -18 a 8 grados', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/te052.jpg'], priceBase: 6.50, price1: 5.63, price2: 5.19, price3: 4.53 },
  /*TE-053*/{ id: 840, name: 'Termostato Refrigerador K50P1133 de -18 a 8 grados', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/te053.jpg'], priceBase: 7, price1: 6.07, price2: 5.61, price3: 4.91 },
  { id: 841, name: 'Timer 8Hr20min Plas Bco AP14', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti004.jpg'], priceBase: 8, price1: 6.96, price2: 6.44, price3: 5.66 },
  /*TI-006*/{ id: 842, name: 'Timer ajustable de 6h hasta 24h hasta 250v', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti006.jpg'], priceBase: 10, price1: 8.69, price2: 8.04, price3: 7.06 },
  { id: 843, name: 'Timer de Nevera Visor 720 6hx25 min chino', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti008.jpg'], priceBase: 9, price1: 7.98, price2: 7.47, price3: 6.7 },
  { id: 844, name: 'Timer Deshielo 10Hrs Orig.2188371', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti010.jpg'], priceBase: 8, price1: 6.97, price2: 6.45, price3: 5.67 },
  /*TE-011*/{ id: 845, name: 'Timer Deshielo 10Hrs/30m 110V Mabe /GE', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti011.jpg'], priceBase: 8, price1: 6.98, price2: 6.47, price3: 5.71 },
  /*TE-012*/{ id: 846, name: 'Timer Lavadora Asiatica 6 cables Cuadrado.C/Oreja Inclinada', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti012.jpg'], priceBase: 5, price1: 4.31, price2: 3.96, price3: 3.45 },
  /*TE-013*/{ id: 847, name: 'Timer Nevera Asiatica 6hx21 min', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti013.jpg'], priceBase: 8, price1: 6.98, price2: 6.47, price3: 5.71 },
  /*TE-014*/{ id: 848, name: 'Timer Nevera Asiatica 6hx25 min', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti014.jpg'], priceBase: 8, price1: 7.00, price2: 6.50, price3: 5.75 },
  /*TI-016*/{ id: 849, name: 'Timer Nevera transp DS-003 6hx21 min', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti016.jpg'], priceBase: 8, price1: 7.16, price2: 6.74, price3: 6.10 },
  { id: 850, name: 'Timer univ 4H 25min DS004A 1/2HP 110V 10A', desc: '', categories: ['refrigeracion'], images: ['img/productos/ti017.jpg'], priceBase: 8, price1: 6.96, price2: 6.44, price3: 5.66 },
  { id: 851, name: 'Toma de evaporador 1/2', desc: '', categories: ['refrigeracion'], images: ['img/productos/to001.jpg'], priceBase: 6, price1: 5.52, price2: 5.29, price3: 4.93 },
  { id: 852, name: 'Toma de evaporador 3/8', desc: '', categories: ['refrigeracion'], images: ['img/productos/to002.jpg'], priceBase: 5, price1: 4.58, price2: 4.37, price3: 4.05 },
  { id: 853, name: 'Toma Doble Universal -110-15A Blanco Q7-Lumina', desc: '', categories: ['electricas'], images: ['img/productos/to003.jpg'], priceBase: 2.2, price1: 1.93, price2: 1.79, price3: 1.58 },
  { id: 854, name: 'Tomacorriente Tri.20A/240V-Blanco-Q7-Lumina', desc: '', categories: ['electricas'], images: ['img/productos/to004.jpg'], priceBase: 1.5, price1: 1.32, price2: 1.24, price3: 1.1 },
  /*TO-005*/{ id: 855, name: 'Tornillos Drywall 4.2x100mm', desc: '', categories: ['herramientas'], images: ['img/productos/to005.jpg'], priceBase: 0.07, price1: 0.06, price2: 0.06, price3: 0.05 },
  /*TO-006*/{ id: 856, name: 'Tornillos Drywall rosca ancha 3.5x38mm', desc: '', categories: ['herramientas'], images: ['img/productos/to006.jpg'], priceBase: 0.03, price1: 0.02, price2: 0.02, price3: 0.02 },
  /*TR-001*/{ id: 857, name: 'Trampa de Cobre Soldable 3/4"', desc: '', categories: ['refrigeracion'], images: ['img/productos/tr001.jpg'], priceBase: 8, price1: 7.22, price2: 6.83, price3: 6.24 },
  /*TR-002*/{ id: 858, name: 'Trampa de Cobre Soldable 5/8"', desc: '', categories: ['refrigeracion'], images: ['img/productos/tr001.jpg'], priceBase: 5, price1: 4.48, price2: 4.22, price3: 3.83 },
  /*TR-003*/{ id: 859, name: 'Trampa de Cobre Soldable 7/8"', desc: '', categories: ['refrigeracion'], images: ['img/productos/tr001.jpg'], priceBase: 10, price1: 9.14, price2: 8.71, price3: 8.07 },
  { id: 860, name: 'Tuerca 1/2 reforzada', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu004.jpg'], priceBase: 1.20, price1: 1.06, price2: 0.99, price3: 0.89 },
  { id: 861, name: 'Tuerca 3/4 reforzada', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu004.jpg'], priceBase: 3, price1: 2.66, price2: 2.49, price3: 2.24 },
  /*TU-006*/{ id: 862, name: 'Tuerca 5/16 estándar', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu006.jpg'], priceBase: 0.60, price1: 0.52, price2: 0.49, price3: 0.43 },
  { id: 863, name: 'Tuerca 5/16 reforzada', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu007.jpg'], priceBase: 0.90, price1: 0.81, price2: 0.76, price3: 0.70 },
  { id: 864, name: 'Tuerca 5/8 reforzada', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu008.jpg'], priceBase: 2, price1: 1.75, price2: 1.62, price3: 1.43 },
  { id: 865, name: 'Tuerca 7/8 reforzada', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu009.jpg'], priceBase: 2.70, price1: 2.43, price2: 2.30, price3: 2.10 },
  /*TU-010*/{ id: 866, name: 'Tuercas exagonales autoblocantes M6', desc: '', categories: ['herramientas'], images: ['img/productos/tu010.jpg'], priceBase: 1.80, price1: 1.60, price2: 1.49, price3: 1.34 },
  { id: 867, name: 'Turbina A.A Vent 178x50 Eje 5/16 Plast', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu012-014.jpg'], priceBase: 10, price1: 8.88, price2: 8.32, price3: 7.48 },
  { id: 868, name: 'Turbina A.A Vent 182x52 Eje 5/16 Plast', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu012-014.jpg'], priceBase: 10, price1: 8.1, price2: 7.15, price3: 5.72 },
  { id: 869, name: 'Turbina A.A Vent 182x76 Eje 1/2 Plast', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu012-014.jpg'], priceBase: 10, price1: 8.89, price2: 8.33, price3: 7.5 },
  { id: 870, name: 'Turbina P/ split 93x612mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu015.jpg'], priceBase: 15, price1: 13.45, price2: 12.68, price3: 11.52 },
  { id: 871, name: 'Turbina P/split 95x609.5mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu016.jpg'], priceBase: 10, price1: 9.20, price2: 8.80, price3: 8.20 },
  { id: 872, name: 'Turbina P/split 95x609.5mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu017.jpg'], priceBase: 18, price1: 16.05, price2: 15.08, price3: 13.62 },
  { id: 873, name: 'Turbina P/Split 96x611mm', desc: '', categories: ['refrigeracion'], images: ['img/productos/tu018.jpg'], priceBase: 15, price1: 13.49, price2: 12.74, price3: 11.61 },
  { id: 874, name: 'Unidad condensadora 1/2 110v R-134a Danfoss', desc: '', categories: ['refrigeracion'], images: ['img/productos/un007.jpg'], priceBase: 200, price1: 184, price2: 176, price3: 164 },
  { id: 875, name: 'Unidad condensadora 1/3 110v R-134a Danfoss', desc: '', categories: ['refrigeracion'], images: ['img/productos/un006.jpg'], priceBase: 200, price1: 184, price2: 176, price3: 164 },
  /*VA-002*/{ id: 876, name: 'Válvula de Expansión Térmica Universal (-29⁰C a 10⁰C) 1T,1-1/2,2T', desc: '', categories: ['refrigeracion'], images: ['img/productos/va002.jpg'], priceBase: 20, price1: 17.89, price2: 16.84, price3: 15.26 },
  /*VA-003*/{ id: 877, name: 'Válvula de regulación de presión de agua 1/4"(0-145 psi)', desc: '', categories: ['herramientas'], images: ['img/productos/va003.jpg'], priceBase: 12, price1: 10.70, price2: 10.06, price3: 9.09 },
  /*VA-004*/{ id: 878, name: 'Válvula de servicio 1/2"', desc: '', categories: ['herramientas'], images: ['img/productos/va004.jpg'], priceBase: 5, price1: 4.41, price2: 4.11, price3: 3.67 },
  /*VA-005*/{ id: 879, name: 'Válvula de servicio 1/4"', desc: '', categories: ['herramientas'], images: ['img/productos/va005.jpg'], priceBase: 7, price1: 6.29, price2: 5.93, price3: 5.39 },
  /*VA-006*/{ id: 880, name: 'Válvula de servicio 3/8"', desc: '', categories: ['herramientas'], images: ['img/productos/va006.jpg'], priceBase: 8.50, price1: 7.76, price2: 7.39, price3: 6.83 },
  /*VA-008*/{ id: 881, name: 'Válvula dispensadora CT341 R134,R22,410', desc: '', categories: ['refrigeracion'], images: ['img/productos/va008.jpg'], priceBase: 5, price1: 4.47, price2: 4.20, price3: 3.80 },
  { id: 882, name: 'Válvula dispensadora para bala de refrigerante (Plateada)', desc: '', categories: ['refrigeracion'], images: ['img/productos/va010.jpg'], priceBase: 8, price1: 7.18, price2: 6.77, price3: 6.16 },
  /*VA-011*/{ id: 883, name: 'Valvula saca gusanillo 1/4-5/16', desc: '', categories: ['refrigeracion'], images: ['img/productos/va011.jpg'], priceBase: 18, price1: 16.11, price2: 15.17, price3: 13.76 },
  /*VA-012*/{ id: 884, name: 'Valvula Solenoide 3/4 SAE 220V', desc: '', categories: ['refrigeracion'], images: ['img/productos/va012.jpg'], priceBase: 35, price1: 32.26, price2: 30.89, price3: 28.84 },
  /*VA-013*/{ id: 885, name: 'Valvula Solenoide 5/8 SAE 220V', desc: '', categories: ['refrigeracion'], images: ['img/productos/va013.jpg'], priceBase: 30, price1: 27.45, price2: 26.17, price3: 24.26 },
  /*VA-014*/{ id: 886, name: 'Valvula Solenoide 7/8 SAE 220V 60hz', desc: '', categories: ['refrigeracion'], images: ['img/productos/va014.jpg'], priceBase: 70, price1: 64.72, price2: 62.09, price3: 58.13 },
  /*VA-015*/{ id: 887, name: 'Valvula Solenoide 7/8 Solder 220V', desc: '', categories: ['refrigeracion'], images: ['img/productos/va015.jpg'], priceBase: 45, price1: 41.55, price2: 39.82, price3: 37.23 },
  { id: 888, name: 'Varilla de Bronce 3/32x 36 UNI-1501 con fundente', desc: '', categories: ['refrigeracion'], images: ['img/productos/va0181.jpg'], priceBase: 2.8, price1: 2.48, price2: 2.31, price3: 2.07 },
  /*VA-016*/{ id: 889, name: 'Varilla de Plata', desc: '', categories: ['refrigeracion'], images: ['img/productos/va016.jpg'], priceBase: 1, price1: 0.91, price2: 0.87, price3: 0.80 },
  /*VA-020*/{ id: 890, name: 'Varilla de soldadura con fundente aluminio-cobre 2mm', desc: '', categories: ['herramientas'], images: ['img/productos/va020.jpg'], priceBase: 1, price1: 0.83, price2: 0.75, price3: 0.63 },
  { id: 891, name: 'Vaso de Vidrio Licuadora Oster', desc: '', categories: [''], images: ['img/productos/VA022.jpg'], priceBase: 15, price1: 13.1, price2: 12.14, price3: 10.72},
  /*VA-023*/{ id: 892, name: 'Vaso Plastico Oster', desc: '', categories: ['herramientas'], images: ['img/productos/va023.jpg'], priceBase: 9, price1: 7.73, price2: 7.10, price3: 6.15 },
  { id: 893, name: 'Ventilador recargable coldSky 20000 mAh 8 velocidades/4 linternas led c/control remoto (doble aspa)', desc: '', categories: ['electricidad'], images: ['img/productos/ve007.jpg'], priceBase: 55, price1: 51.27, price2: 49.4, price3: 46.6 },
  { id: 894, name: 'Ventilador recargable coldSky 40000 mAh con led de 32 pcs (grande)', desc: '', categories: ['electricidad'], images: ['img/productos/ve009.jpg'], priceBase: 115, price1: 109.36, price2: 106.54, price3: 102.32 },
  { id: 895, name: 'Ventilador Recargable inteligente c/spray fan y luces (verde)', desc: '', categories: ['solar'], images: ['img/productos/ventilador verde.png'], priceBase: 45, price1: 42.82, price2: 41.72, price3: 40.09 },
  { id: 896, name: 'Ventilador recargable TAZTIR 20000 mAh 4 en 1 con paneles en la base y altura ajustable', desc: '', categories: ['electricidad'], images: ['img/productos/ve008.jpg'], priceBase: 75, price1: 70.54, price2: 68.31, price3: 64.96 },
  { id: 897, name: 'Ventilador Recargable X13 20000mAh c/mando', desc: '', categories: ['solar'], images: ['img/productos/ventilador n.png'], priceBase: 55, price1: 49.1, price2: 46.15, price3: 41.73 },
  { id: 898, name: 'Virulero mediano 1/8 a 3/4 CFT 275', desc: '', categories: ['herramientas','refrigeracion'], images: ['img/productos/vi001.png'], priceBase: 45, price1: 38.7, price2: 35.56, price3: 30.84 },
  /*VI-001*/{ id: 899, name: 'Virulero mediano 1/8 a 3/4 CFT 275', desc: '', categories: ['herramientas'], images: ['img/productos/vi001.jpg'], priceBase: 45, price1: 38.70, price2: 35.56, price3: 30.84 },
];

// 🔄 ORDENAR PRODUCTOS ALFABÉTICAMENTE
function sortProductsAlphabetically(products) {
    return [...products].sort((a, b) => a.name.localeCompare(b.name, 'es', { sensitivity: 'base' }));
}

const SORTED_PRODUCTS = sortProductsAlphabetically(PRODUCTS);

// Estado global
let cart = [];
let activeCategory = 'todas';
let currentTotal = 0;
let baseTotal = 0;
let currentPage = 1;
const PRODUCTS_PER_PAGE = 16;
let searchTerm = '';
let filteredSearchProducts = [];

// Modal variables
let productModal, modalClose, modalImg, modalName, modalDesc, modalPrice, modalAddBtn;
let currentModalProductId = null;
let currentModalImageIndex = 0;
let modalImages = [];

let swipeStartX = 0;
const swipeThreshold = 50;

// Elementos DOM
let productsContainer, catListMobile, catListDesktop;
let cartItemsContainer, cartItemsMobile;
let cartTotalSpan, cartTotalMobile;
let savingsMsg, savingsMsgMobile;
let savingsAmountDesktop, savingsAmountMobile;
let cartBadge;
let menuToggle, sideMenu, menuOverlay, closeMenu;
let cartToggleMobile, cartDrawer, cartOverlay, closeCartDrawer;
let clearCartBtn, clearCartBtnMobile, sendWhatsApp, sendWhatsAppMobile;
let currencyToggleDesktop, currencyToggleMobile;
let bannerContainer, bannerDots;

// ---------- UTILIDADES DE MONEDA ----------
function formatMoney(amount) {
  return useCUP ? `CUP ${(amount * USD_TO_CUP).toFixed(2)}` : `$${amount.toFixed(2)}`;
}

function getPriceForTotal(product, total) {
  if (total > 1000) return product.price3;
  if (total > 500) return product.price2;
  if (total > 200) return product.price1;
  return product.priceBase;
}

function getPriceTierLabel() {
  if (baseTotal > 1000) return 'Súper oferta';
  if (baseTotal > 500) return 'Mejor oferta';
  if (baseTotal > 200) return 'Oferta';
  return '';
}

function getSavingsMessage(baseSubtotal) {
  if (baseSubtotal > 1000) return '🎉 Grupo 3 de precios activo';
  if (baseSubtotal > 500) return '🏷️ Grupo 2 de precios activo';
  if (baseSubtotal > 200) return '✨ Grupo 1 de precios activo';
  if (baseSubtotal <= 200) {
    return `💡 Agrega ${formatMoney(200 - baseSubtotal)} más para la oferta`;
  }
  if (baseSubtotal <= 500) {
    return `💡 Agrega ${formatMoney(500 - baseSubtotal)} más para mejores precios`;
  }
  return `💡 Agrega ${formatMoney(1000 - baseSubtotal)} más para súper precios`;
}

function calculateStableTotals() {
  baseTotal = 0;
  cart.forEach(item => {
    const product = SORTED_PRODUCTS.find(p => p.id === item.id);
    if (product) baseTotal += product.priceBase * item.quantity;
  });
  currentTotal = cart.reduce((total, item) => {
    const product = SORTED_PRODUCTS.find(p => p.id === item.id);
    return product
      ? total + getPriceForTotal(product, baseTotal) * item.quantity
      : total;
  }, 0);
}

function refreshUI() {
  calculateStableTotals();
  updateCartBadgeAndMessages();
  renderCartItems(cartItemsContainer);
  renderCartItems(cartItemsMobile);
  renderProducts();
  updateTotalAndSavingsDisplay();
}

function updateCartBadgeAndMessages() {
  const totalItems = cart.reduce((acc, i) => acc + i.quantity, 0);
  cartBadge.textContent = totalItems;
  const msg = getSavingsMessage(baseTotal);
  if (savingsMsg) savingsMsg.textContent = msg;
  if (savingsMsgMobile) savingsMsgMobile.textContent = msg;
}

function updateTotalAndSavingsDisplay() {
  if (cartTotalSpan) cartTotalSpan.textContent = formatMoney(currentTotal);
  if (cartTotalMobile) cartTotalMobile.textContent = formatMoney(currentTotal);
  const saving = baseTotal - currentTotal;
  if (saving > 0.001) {
    const savingStr = formatMoney(saving);
    if (savingsAmountDesktop) {
      savingsAmountDesktop.textContent = `💰 Ahorro: ${savingStr}`;
      savingsAmountDesktop.style.display = 'block';
    }
    if (savingsAmountMobile) {
      savingsAmountMobile.textContent = `💰 Ahorro: ${savingStr}`;
      savingsAmountMobile.style.display = 'block';
    }
  } else {
    if (savingsAmountDesktop) savingsAmountDesktop.style.display = 'none';
    if (savingsAmountMobile) savingsAmountMobile.style.display = 'none';
  }
}

function renderCartItems(container) {
  if (!container) return;
  if (cart.length === 0) {
    container.innerHTML = '<p style="text-align:center; opacity:0.6;">🛒 Carrito vacío</p>';
    return;
  }
  let html = '';
  cart.forEach(item => {
    const product = SORTED_PRODUCTS.find(p => p.id === item.id);
    if (!product) return;
    const price = getPriceForTotal(product, baseTotal);
    const subtotal = price * item.quantity;
    html += `<div class="cart-item">
      <div class="cart-item-details">
        <span class="cart-item-name">${product.name}</span>
      </div>
      <div class="cart-item-controls">
        <div>
          <button class="decr-btn" data-id="${item.id}">−</button>
          <span style="margin:0 8px;">${item.quantity}</span>
          <button class="incr-btn" data-id="${item.id}">+</button>
        </div>
        <span class="cart-item-subtotal">${formatMoney(subtotal)}</span>
      </div>
    </div>`;
  });
  container.innerHTML = html;
  container.querySelectorAll('.incr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const product = SORTED_PRODUCTS.find(p => p.id === id);
      if (product) addToCart(product);
    });
  });
  container.querySelectorAll('.decr-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      decreaseQuantity(id);
    });
  });
}

// ---------- PAGINACIÓN ----------
function renderPaginationControls(totalPages) {
  let paginationDiv = document.getElementById('pagination-controls');

  if (!paginationDiv && productsContainer) {
    paginationDiv = document.createElement('div');
    paginationDiv.id = 'pagination-controls';
    paginationDiv.className = 'pagination';
    productsContainer.insertAdjacentElement('afterend', paginationDiv);
  }

  if (!paginationDiv) return;

  if (totalPages <= 1) {
    paginationDiv.innerHTML = '';
    return;
  }

  let controlsHtml = `
    <button class="page-btn" data-page="prev" ${currentPage === 1 ? 'disabled' : ''}>
      ◀ Anterior
    </button>
  `;

  // Primera página
  controlsHtml += `
    <button class="page-btn ${currentPage === 1 ? 'active-page' : ''}" data-page="1">
      1
    </button>
  `;

  // Puntos suspensivos al inicio
  if (currentPage > 3) {
    controlsHtml += `<span class="pagination-dots">...</span>`;
  }

  // Páginas cercanas a la actual
  const startPage = Math.max(2, currentPage - 2);
  const endPage = Math.min(totalPages - 1, currentPage + 2);

  for (let i = startPage; i <= endPage; i++) {
    controlsHtml += `
      <button class="page-btn ${i === currentPage ? 'active-page' : ''}"
              data-page="${i}">
        ${i}
      </button>
    `;
  }

  // Puntos suspensivos al final
  if (currentPage < totalPages - 3) {
    controlsHtml += `<span class="pagination-dots">...</span>`;
  }

  // Última página
  if (totalPages > 1) {
    controlsHtml += `
      <button class="page-btn ${currentPage === totalPages ? 'active-page' : ''}"
              data-page="${totalPages}">
        ${totalPages}
      </button>
    `;
  }

  controlsHtml += `
    <button class="page-btn" data-page="next"
      ${currentPage === totalPages ? 'disabled' : ''}>
      Siguiente ▶
    </button>
  `;

  paginationDiv.innerHTML = controlsHtml;

  paginationDiv.querySelectorAll('.page-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const page = btn.dataset.page;

      if (page === 'prev' && currentPage > 1) {
        currentPage--;
      } else if (page === 'next' && currentPage < totalPages) {
        currentPage++;
      } else if (!isNaN(parseInt(page))) {
        currentPage = parseInt(page);
      }

      renderProducts();

      if (productsContainer) {
        productsContainer.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// ---------- RENDER PRODUCTOS CON SOPORTE PARA MÚLTIPLES CATEGORÍAS ----------
function renderProducts() {
  let productsToRender = [...SORTED_PRODUCTS];
  
  if (searchTerm.trim()) {
    productsToRender = productsToRender.filter(p => 
      p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }
  
  // FILTRO POR CATEGORÍA (ahora revisa si activeCategory está en el array categories)
  if (activeCategory !== 'todas') {
    productsToRender = productsToRender.filter(p => 
      p.categories && p.categories.includes(activeCategory)
    );
  }
  
  if (searchTerm.trim()) {
    filteredSearchProducts = productsToRender;
  }
  
  const totalProducts = productsToRender.length;
  const totalPages = Math.ceil(totalProducts / PRODUCTS_PER_PAGE);
  if (currentPage < 1) currentPage = 1;
  if (currentPage > totalPages && totalPages > 0) currentPage = totalPages;
  const start = (currentPage - 1) * PRODUCTS_PER_PAGE;
  const end = start + PRODUCTS_PER_PAGE;
  const pageProducts = productsToRender.slice(start, end);
  
  let html = '';
  pageProducts.forEach(prod => {
    const qty = cart.find(i => i.id === prod.id)?.quantity || 0;
    const price = getPriceForTotal(prod, baseTotal);
    const tier = getPriceTierLabel();
    const showOld = price < prod.priceBase;
    const oldPriceHtml = showOld ? `<span class="old-price">${formatMoney(prod.priceBase)}</span>` : '';
    const badge = tier && price < prod.priceBase
      ? `<span class="price-tier-badge">${tier}</span>`
      : '';
    const imgSrc = (prod.images && prod.images.length) ? prod.images[0] : 'img/placeholder.png';
    html += `<div class="product-card">
      <img src="${imgSrc}" alt="${prod.name}" class="product-img" onerror="this.src='img/placeholder.png'">
      <div class="product-name">${prod.name}</div>
      <div class="product-price">${oldPriceHtml} ${formatMoney(price)} ${badge}</div>
      <div class="product-actions">
        <button class="decr-prod-btn" data-id="${prod.id}" ${qty === 0 ? 'disabled' : ''}>−</button>
        <span>${qty}</span>
        <button class="incr-prod-btn" data-id="${prod.id}">+</button>
      </div>
    </div>`;
  });
  productsContainer.innerHTML = html || '<p>No hay productos disponibles</p>';

  document.querySelectorAll('.product-img').forEach(img => {
    img.addEventListener('click', function() {
      const productId = parseInt(this.closest('.product-card').querySelector('.incr-prod-btn').dataset.id);
      openProductModal(productId);
    });
  });

  document.querySelectorAll('.incr-prod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      const product = SORTED_PRODUCTS.find(p => p.id === id);
      if (product) addToCart(product);
    });
  });
  document.querySelectorAll('.decr-prod-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = Number(btn.dataset.id);
      decreaseQuantity(id);
    });
  });
  renderPaginationControls(totalPages);
}

// ---------- BÚSQUEDA CON AUTOCOMPLETADO (MULTICATEGORÍA EN SUGERENCIAS) ----------
function filterProductsBySearch(term) {
  if (!term.trim()) return [];
  const lowerTerm = term.toLowerCase();
  return SORTED_PRODUCTS.filter(p => p.name.toLowerCase().includes(lowerTerm));
}

function showSuggestions(term, inputElement, suggestionsContainer) {
  if (!term.trim()) {
    suggestionsContainer.classList.remove('show');
    return;
  }
  const matches = filterProductsBySearch(term);
  if (matches.length === 0) {
    suggestionsContainer.innerHTML = '<div class="no-suggestions">No hay productos 😕</div>';
    suggestionsContainer.classList.add('show');
    return;
  }
  let html = '';
  matches.forEach(product => {
    // Obtener nombres de las categorías del producto (puede tener varias)
    const catNames = product.categories
      .map(catId => CATEGORIES.find(c => c.id === catId)?.name || catId)
      .join(', ');
    html += `<div class="suggestion-item" data-id="${product.id}">
              <span class="suggestion-name">${product.name}</span>
              <span class="suggestion-category">${catNames}</span>
            </div>`;
  });
  suggestionsContainer.innerHTML = html;
  suggestionsContainer.classList.add('show');
  suggestionsContainer.querySelectorAll('.suggestion-item').forEach(item => {
    item.addEventListener('click', () => {
      const productId = parseInt(item.dataset.id);
      const product = SORTED_PRODUCTS.find(p => p.id === productId);
      if (product) {
        searchTerm = product.name;
        inputElement.value = product.name;
        filteredSearchProducts = [product];
        activeCategory = 'todas';
        currentPage = 1;
        renderProducts();
        renderCategoryLists();
        suggestionsContainer.classList.remove('show');

        // Cerrar menú lateral al seleccionar un producto
if (sideMenu) sideMenu.classList.remove('active');
if (menuOverlay) menuOverlay.classList.remove('active');
      }
    });
  });
}

function initSearch() {
  const searchInputs = document.querySelectorAll('.search-input');
  searchInputs.forEach(input => {
    const suggestionsContainer = input.closest('.search-container').querySelector('.suggestions-list');
    input.addEventListener('input', (e) => {
      const term = e.target.value;
      searchTerm = term;
      currentPage = 1;
      if (term.trim() === '') {
        filteredSearchProducts = [];
        suggestionsContainer.classList.remove('show');
        renderProducts();
        activeCategory = 'todas';
        renderCategoryLists();
      } else {
        filteredSearchProducts = filterProductsBySearch(term);
        showSuggestions(term, input, suggestionsContainer);
        renderProducts();
      }
    });
    document.addEventListener('click', (e) => {
      if (!input.contains(e.target) && !suggestionsContainer.contains(e.target)) {
        suggestionsContainer.classList.remove('show');
      }
    });
  });
}

// ---------- CATEGORÍAS (sin cambios visuales) ----------
function renderCategoryLists() {
  const render = (cont) => {
    if (!cont) return;
    cont.innerHTML = '';
    CATEGORIES.forEach(cat => {
      const li = document.createElement('li');
      li.className = 'category-item';
      li.innerHTML = `<i class="fas fa-${cat.icon}"></i> ${cat.name}`;
      li.dataset.cat = cat.id;
      if (cat.id === activeCategory) li.classList.add('active');
      li.addEventListener('click', () => {
        activeCategory = cat.id;
        searchTerm = '';
        filteredSearchProducts = [];
        document.querySelectorAll('.search-input').forEach(inp => inp.value = '');
        currentPage = 1;
        renderCategoryLists();
        renderProducts();
        if (sideMenu && sideMenu.classList.contains('active')) {
          sideMenu.classList.remove('active');
          if (menuOverlay) menuOverlay.classList.remove('active');
        }
      });
      cont.appendChild(li);
    });
  };
  render(catListMobile);
  render(catListDesktop);
}

// ---------- CARRITO ----------
function addToCart(product) {
  const existing = cart.find(i => i.id === product.id);
  existing ? existing.quantity++ : cart.push({ id: product.id, quantity: 1 });
  refreshUI();
}

function decreaseQuantity(id) {
  const idx = cart.findIndex(i => i.id === id);
  if (idx === -1) return;
  if (cart[idx].quantity > 1) cart[idx].quantity--;
  else cart.splice(idx, 1);
  refreshUI();
}

function clearCart() {
  cart = [];
  refreshUI();
}

// ---------- WHATSAPP ----------
function sendOrder() {
  if (cart.length === 0) return;
  let msg = '🛒 *Pedido Mercoventas*\n';
  cart.forEach(item => {
    const p = SORTED_PRODUCTS.find(pr => pr.id === item.id);
    if (!p) return;
    const price = getPriceForTotal(p, baseTotal);
    msg += `• ${p.name} x${item.quantity} - ${formatMoney(price * item.quantity)}\n`;
  });
  msg += `\n*Total: ${formatMoney(currentTotal)}*`;
  if (baseTotal > currentTotal) msg += `\n*Ahorro: ${formatMoney(baseTotal - currentTotal)}*`;
  window.open(`https://wa.me/5350746228?text=${encodeURIComponent(msg)}`, '_blank');
}

// ---------- BANNER ----------
let currentSlide = 0, slideInterval;
function initBanner() {
  if (!bannerContainer) return;
  BANNER_SLIDES.forEach((s, i) => {
    const div = document.createElement('div');
    div.className = `banner-slide ${i === 0 ? 'active' : ''}`;
    div.style.backgroundImage = `url('${s.image}')`;
    if (s.text) {
      const span = document.createElement('span');
      span.textContent = s.text;
      div.appendChild(span);
    }
    bannerContainer.insertBefore(div, bannerDots);
  });
  document.querySelectorAll('.banner-slide').forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = `dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => {
      document.querySelectorAll('.banner-slide').forEach((s, j) => s.classList.toggle('active', j === i));
      document.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === i));
      currentSlide = i;
    });
    bannerDots.appendChild(dot);
  });
  slideInterval = setInterval(() => {
    currentSlide = (currentSlide + 1) % BANNER_SLIDES.length;
    document.querySelectorAll('.banner-slide').forEach((s, j) => s.classList.toggle('active', j === currentSlide));
    document.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === currentSlide));
  }, 4000);
}

// ---------- DRAWERS ----------
function closeAll() {
  if (sideMenu) sideMenu.classList.remove('active');
  if (cartDrawer) cartDrawer.classList.remove('active');
  if (menuOverlay) menuOverlay.classList.remove('active');
  if (cartOverlay) cartOverlay.classList.remove('active');
  if (productModal) closeModal();
}

// ========== MODAL CON SWIPE ==========
function openProductModal(productId) {
  const prod = SORTED_PRODUCTS.find(p => p.id === productId);
  if (!prod) return;

  currentModalProductId = productId;
  modalImages = prod.images && prod.images.length ? [...prod.images] : [];
  if (modalImages.length === 0) modalImages = ['img/placeholder.png'];
  currentModalImageIndex = 0;

  updateModalImage();
  modalName.textContent = prod.name;
  modalDesc.textContent = prod.desc || 'Producto de alta calidad, nuevo y sellado. Usted lo estrena';

  const price = getPriceForTotal(prod, baseTotal);
  const showOld = price < prod.priceBase;
  modalPrice.innerHTML = showOld
    ? `<span class="old-price">${formatMoney(prod.priceBase)}</span> ${formatMoney(price)}`
    : formatMoney(price);

  productModal.classList.add('active');
  setupSwipeContainer();
}

function updateModalImage() {
  if (modalImages.length === 0) return;
  const src = modalImages[currentModalImageIndex];
  modalImg.src = src;
  modalImg.onerror = () => { modalImg.src = 'img/placeholder.png'; };
}

function nextImage() {
  if (modalImages.length <= 1) return;
  currentModalImageIndex = (currentModalImageIndex + 1) % modalImages.length;
  updateModalImage();
}

function prevImage() {
  if (modalImages.length <= 1) return;
  currentModalImageIndex = (currentModalImageIndex - 1 + modalImages.length) % modalImages.length;
  updateModalImage();
}

function setupSwipeContainer() {
  let swiper = document.getElementById('modal-image-swiper');
  if (!swiper) {
    swiper = document.createElement('div');
    swiper.id = 'modal-image-swiper';
    swiper.style.position = 'relative';
    swiper.style.overflow = 'hidden';
    swiper.style.userSelect = 'none';
    modalImg.parentNode.insertBefore(swiper, modalImg);
    swiper.appendChild(modalImg);
    const dotsContainer = document.createElement('div');
    dotsContainer.className = 'modal-dots';
    swiper.appendChild(dotsContainer);
  }
  updateModalDots();

  swiper.removeEventListener('touchstart', handleSwipeStart);
  swiper.removeEventListener('touchend', handleSwipeEnd);
  swiper.addEventListener('touchstart', handleSwipeStart, {passive: true});
  swiper.addEventListener('touchend', handleSwipeEnd);

  swiper.removeEventListener('mousedown', handleMouseDown);
  swiper.removeEventListener('mouseup', handleMouseUp);
  swiper.addEventListener('mousedown', handleMouseDown);
  swiper.addEventListener('mouseup', handleMouseUp);
  modalImg.addEventListener('dragstart', e => e.preventDefault());
}

function updateModalDots() {
  const swiper = document.getElementById('modal-image-swiper');
  if (!swiper || modalImages.length <= 1) return;
  let dotsContainer = swiper.querySelector('.modal-dots');
  if (!dotsContainer) {
    dotsContainer = document.createElement('div');
    dotsContainer.className = 'modal-dots';
    swiper.appendChild(dotsContainer);
  }
  dotsContainer.innerHTML = '';
  for (let i = 0; i < modalImages.length; i++) {
    const dot = document.createElement('span');
    dot.className = `modal-dot ${i === currentModalImageIndex ? 'active' : ''}`;
    dot.addEventListener('click', () => {
      currentModalImageIndex = i;
      updateModalImage();
      updateModalDots();
    });
    dotsContainer.appendChild(dot);
  }
}

function handleSwipeStart(e) {
  swipeStartX = e.touches[0].clientX;
}

function handleSwipeEnd(e) {
  if (!swipeStartX) return;
  const diff = e.changedTouches[0].clientX - swipeStartX;
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) prevImage();
    else nextImage();
    updateModalDots();
  }
  swipeStartX = 0;
}

function handleMouseDown(e) {
  e.preventDefault();
  swipeStartX = e.clientX;
}

function handleMouseUp(e) {
  if (!swipeStartX) return;
  const diff = e.clientX - swipeStartX;
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) prevImage();
    else nextImage();
    updateModalDots();
  }
  swipeStartX = 0;
}

function closeModal() {
  productModal.classList.remove('active');
  currentModalProductId = null;
  modalImages = [];
}

// ---------- INICIALIZACIÓN ----------
function init() {
  productsContainer = document.getElementById('products-container');
  catListMobile = document.getElementById('categories-list');
  catListDesktop = document.getElementById('desktop-categories-list');
  cartItemsContainer = document.getElementById('cart-items-container');
  cartItemsMobile = document.getElementById('cart-items-container-mobile');
  cartTotalSpan = document.getElementById('cart-total');
  cartTotalMobile = document.getElementById('cart-total-mobile');
  savingsMsg = document.getElementById('savings-message');
  savingsMsgMobile = document.getElementById('savings-message-mobile');
  savingsAmountDesktop = document.getElementById('savings-amount-desktop');
  savingsAmountMobile = document.getElementById('savings-amount-mobile');
  cartBadge = document.getElementById('cart-count-badge');
  menuToggle = document.getElementById('menuToggle');
  sideMenu = document.getElementById('sideMenu');
  menuOverlay = document.getElementById('menuOverlay');
  closeMenu = document.getElementById('closeMenu');
  cartToggleMobile = document.getElementById('cartToggleMobile');
  cartDrawer = document.getElementById('cartDrawer');
  cartOverlay = document.getElementById('cartOverlay');
  closeCartDrawer = document.getElementById('closeCartDrawer');
  clearCartBtn = document.getElementById('clearCartBtn');
  clearCartBtnMobile = document.getElementById('clearCartBtnMobile');
  sendWhatsApp = document.getElementById('sendWhatsApp');
  sendWhatsAppMobile = document.getElementById('sendWhatsAppMobile');
  currencyToggleDesktop = document.getElementById('currencyToggleDesktop');
  currencyToggleMobile = document.getElementById('currencyToggleMobile');
  bannerContainer = document.getElementById('banner');
  bannerDots = document.getElementById('bannerDots');

  productModal = document.getElementById('productModal');
  modalClose = document.getElementById('modalClose');
  modalImg = document.getElementById('modal-img');
  modalName = document.getElementById('modal-name');
  modalDesc = document.getElementById('modal-desc');
  modalPrice = document.getElementById('modal-price');
  modalAddBtn = document.getElementById('modal-add-btn');

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (productModal) {
    productModal.addEventListener('click', (e) => {
      if (e.target === productModal) closeModal();
    });
  }
  if (modalAddBtn) {
    modalAddBtn.addEventListener('click', () => {
      if (currentModalProductId) {
        const product = SORTED_PRODUCTS.find(p => p.id === currentModalProductId);
        if (product) addToCart(product);
        closeModal();
      }
    });
  }

  initBanner();
  renderCategoryLists();
  refreshUI();
  initSearch();

  if (menuToggle) menuToggle.addEventListener('click', () => {
    if (sideMenu) sideMenu.classList.add('active');
    if (menuOverlay) menuOverlay.classList.add('active');
  });
  if (closeMenu) closeMenu.addEventListener('click', closeAll);
  if (menuOverlay) menuOverlay.addEventListener('click', closeAll);
  if (cartToggleMobile) cartToggleMobile.addEventListener('click', () => {
    if (cartDrawer) cartDrawer.classList.add('active');
    if (cartOverlay) cartOverlay.classList.add('active');
  });
  if (closeCartDrawer) closeCartDrawer.addEventListener('click', closeAll);
  if (cartOverlay) cartOverlay.addEventListener('click', closeAll);
  if (clearCartBtn) clearCartBtn.addEventListener('click', clearCart);
  if (clearCartBtnMobile) clearCartBtnMobile.addEventListener('click', clearCart);
  if (sendWhatsApp) sendWhatsApp.addEventListener('click', sendOrder);
  if (sendWhatsAppMobile) sendWhatsAppMobile.addEventListener('click', sendOrder);

  const toggleCurrency = (checked) => {
    useCUP = checked;
    refreshUI();
  };
  if (currencyToggleDesktop) currencyToggleDesktop.addEventListener('change', (e) => {
    if (currencyToggleMobile) currencyToggleMobile.checked = e.target.checked;
    toggleCurrency(e.target.checked);
  });
  if (currencyToggleMobile) currencyToggleMobile.addEventListener('change', (e) => {
    if (currencyToggleDesktop) currencyToggleDesktop.checked = e.target.checked;
    toggleCurrency(e.target.checked);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAll();
  });
}

document.addEventListener('DOMContentLoaded', init);
window.addEventListener('beforeunload', () => {
  if (slideInterval) clearInterval(slideInterval);
});