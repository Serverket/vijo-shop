const catalogCategories = [
  {
    id: 'smartphones',
    title: 'Smartphones',
    icon: '📱',
    accent: 'linear-gradient(120deg, rgba(99,102,241,0.35), rgba(59,130,246,0.25))',
    items: [
      {
        id: 'iphone-16-pro-max',
        name: 'iPhone 16 Pro Max 512GB',
        highlight: 'Chip A18 Pro • Titanio Natural',
        description: 'La nueva generación Pro con cámara tetraprisma y captura espacial preparada para Apple Vision Pro.',
        details: ['Pantalla ProMotion 6.9"', 'Triple cámara 48 MP', 'USB-C con Thunderbolt'],
        price: 1499,
        priceLabel: 'USD 1,499'
      },
      {
        id: 's24-ultra',
        name: 'Samsung Galaxy S24 Ultra 512GB',
        highlight: 'Galaxy AI • S-Pen integrado',
        description: 'Fotografía nocturna mejorada y herramientas de IA para notas, edición y traducción instantánea.',
        details: ['Snapdragon 8 Gen 3', 'Zoom óptico 5× + 10× digital', 'Pantalla Dynamic AMOLED 2X'],
        price: 1399,
        priceLabel: 'USD 1,399'
      },
      {
        id: 'pixel-9-pro-xl',
        name: 'Google Pixel 9 Pro XL',
        highlight: 'Tensor G4 • Android 15',
        description: 'Experiencia Pixel con fotografía computacional y seguridad Titan, lista para Android 15.',
        details: ['Cámara triple 48 MP', 'Carga inalámbrica 30W', 'Actualizaciones 7 años'],
        price: 1299,
        priceLabel: 'USD 1,299'
      },
      {
        id: 'oneplus-open',
        name: 'OnePlus Open plegable',
        highlight: 'Pantalla Flexi-Fluid 2K • Hasselblad',
        description: 'Formato libro ultraligero con multitarea optimizada y cámaras calibradas por Hasselblad.',
        details: ['Bisagra de titanio', 'Carga SUPERVOOC 67W', 'Estéreo Dolby Atmos'],
        price: 1799,
        priceLabel: 'USD 1,799'
      }
    ]
  },
  {
    id: 'laptops',
    title: 'Laptops',
    icon: '💻',
    accent: 'linear-gradient(120deg, rgba(14,165,233,0.35), rgba(59,130,246,0.2))',
    items: [
      {
        id: 'macbook-pro-m4-14',
        name: 'MacBook Pro 14" M4 Pro',
        highlight: 'Liquid Retina XDR • 18 horas batería',
        description: 'Estación creativa portátil con Neural Engine de última generación y soporte para tres pantallas externas.',
        details: ['M4 Pro 12‑core', '32 GB memoria unificada', 'SSD 1 TB'],
        price: 2499,
        priceLabel: 'USD 2,499'
      },
      {
        id: 'xps-16-2025',
        name: 'Dell XPS 16 OLED',
        highlight: 'Intel Core Ultra • RTX 4070',
        description: 'Potencia para edición 8K y render en tiempo real con diseño edge-to-edge y chasis mecanizado.',
        details: ['Pantalla 3.5K OLED táctil', '32 GB DDR5', 'SSD 1 TB PCIe'],
        price: 2899,
        priceLabel: 'USD 2,899'
      },
      {
        id: 'rog-ally-x',
        name: 'ASUS ROG Zephyrus G16',
        highlight: 'OLED 240 Hz • RTX 4080',
        description: 'Laptop gamer ultra-delgada con vapor chamber y audio espacial Dolby Atmos.',
        details: ['Ryzen 9 8945HS', '32 GB RAM LPDDR5X', 'SSD 1 TB NVMe'],
        price: 2699,
        priceLabel: 'USD 2,699'
      },
      {
        id: 'surface-laptop-7',
        name: 'Surface Laptop 7 Copilot+',
        highlight: 'Qualcomm X Elite • Windows Studio',
        description: 'Diseño minimalista con aceleradores de IA y batería de hasta 20 horas en Microsoft 365.',
        details: ['Pantalla PixelSense 15"', '32 GB RAM', 'SSD 512 GB'],
        price: 2199,
        priceLabel: 'USD 2,199'
      }
    ]
  },
  {
    id: 'audio',
    title: 'Audio Pro',
    icon: '🎧',
    accent: 'linear-gradient(120deg, rgba(244,114,182,0.35), rgba(129,140,248,0.25))',
    items: [
      {
        id: 'airpods-max-2',
        name: 'AirPods Max (2ª gen)',
        highlight: 'Audio espacial • Chip H3',
        description: 'Cancelación de ruido adaptativa y soporte lossless para Apple Music con ultra-low latency.',
        details: ['Hasta 30 h de uso', 'Adaptive Transparency', 'Smart Case magnética'],
        price: 699,
        priceLabel: 'USD 699'
      },
      {
        id: 'sony-wh1000xm6',
        name: 'Sony WH-1000XM6',
        highlight: 'Dual Noise Sensor • LDAC',
        description: 'Cancelación líder con procesador QN2e y modos personalizados para viajes o estudio.',
        details: ['Adaptación a presión atmosférica', 'Speak-to-Chat', '36 h de batería'],
        price: 499,
        priceLabel: 'USD 499'
      },
      {
        id: 'bose-ultra-open',
        name: 'Bose Ultra Open Earbuds',
        highlight: 'OpenAudio™ • Snapdragon Sound',
        description: 'Diseño abierto para uso prolongado con audio espacial inmersivo y microfonía dual.',
        details: ['Water Resistant IPX4', 'Batería 7.5 h', 'Carga rápida USB-C'],
        price: 299,
        priceLabel: 'USD 299'
      },
      {
        id: 'marshall-emberton-ii',
        name: 'Marshall Emberton II',
        highlight: 'True Stereophonic • 30 h',
        description: 'Parlante portátil con firma Marshall y conectividad multipunto Bluetooth 5.3.',
        details: ['Resistencia IP67', 'Aplicación Marshall Bluetooth', 'Carga rápida 20 min = 4 h'],
        price: 199,
        priceLabel: 'USD 199'
      }
    ]
  },
  {
    id: 'smarthome',
    title: 'Smart Home',
    icon: '🏠',
    accent: 'linear-gradient(120deg, rgba(234,179,8,0.35), rgba(16,185,129,0.22))',
    items: [
      {
        id: 'homepod-mini-2',
        name: 'HomePod mini 2',
        highlight: 'Audio 360° • Siri en español',
        description: 'Controla tu hogar inteligente con el nuevo HomePod mini y sensores de temperatura y sonido.',
        details: ['Thread + Matter', 'Reconocimiento de voz multiusuario', 'Emparejamiento estéreo'],
        price: 149,
        priceLabel: 'USD 149'
      },
      {
        id: 'philips-hue-sync',
        name: 'Philips Hue Gradient Sync Box',
        highlight: 'Ambilight para cualquier TV',
        description: 'Sincroniza luces con el contenido de tu televisor e integra tu ecosistema Hue existente.',
        details: ['HDMI 2.1', 'Control por app o voz', 'Compatibilidad HomeKit y Alexa'],
        price: 399,
        priceLabel: 'USD 399'
      },
      {
        id: 'google-nest-lock',
        name: 'Google Nest x Yale Lock',
        highlight: 'Candado inteligente • Integración Nest',
        description: 'Entrada sin llaves con códigos programables y monitoreo remoto desde la app Google Home.',
        details: ['Alertas en tiempo real', 'Modo vacaciones', 'Autocierre'],
        price: 329,
        priceLabel: 'USD 329'
      },
      {
        id: 'dyson-purifier-big',
        name: 'Dyson Purifier Big+Quiet Formaldehyde',
        highlight: 'Cobertura 100 m² • Sensor formaldehído',
        description: 'Purifica el aire silenciosamente y monitorea contaminantes en tiempo real con app Dyson.',
        details: ['Modo auto inteligente', 'Filtro HEPA H13', 'Nivel sonoro 56 dBA'],
        price: 999,
        priceLabel: 'USD 999'
      }
    ]
  },
  {
    id: 'gaming',
    title: 'Gaming',
    icon: '🎮',
    accent: 'linear-gradient(120deg, rgba(99,102,241,0.3), rgba(224,36,36,0.25))',
    items: [
      {
        id: 'ps5-pro',
        name: 'PlayStation 5 Pro 2 TB',
        highlight: 'Ray Tracing 8K • 18 GB GDDR6',
        description: 'La consola más potente de Sony con soporte para audio 3D Tempest y DualSense Edge.',
        details: ['GPU 33.5 TFLOPS', 'Wi-Fi 7 integrado', 'Compatible PS VR2'],
        price: 799,
        priceLabel: 'USD 799'
      },
      {
        id: 'xbox-series-x-elite',
        name: 'Xbox Series X Elite Bundle',
        highlight: '1 TB SSD + mando Elite Series 3',
        description: 'Incluye Game Pass Ultimate 3 meses y soporte para Dolby Vision en juegos.</n>',
        details: ['Quick Resume', '4K 120 fps', 'Refuerzo de carbono reciclado'],
        price: 749,
        priceLabel: 'USD 749'
      },
      {
        id: 'rog-ally-x-pro',
        name: 'ROG Ally X Pro 2025',
        highlight: 'AMD Zen 5c • 144 Hz',
        description: 'Consola portátil Windows con mayor batería y joystick hall effect con iluminación RGB.',
        details: ['SSD 1 TB', '16 GB LPDDR5X', 'Soporte XG Mobile'],
        price: 699,
        priceLabel: 'USD 699'
      },
      {
        id: 'meta-quest-3s',
        name: 'Meta Quest 3S XR',
        highlight: 'Realidad mixta 4K+ • Snapdragon XR2 Gen 2',
        description: 'Experiencias VR y MR sin cables con biblioteca Quest y compatibilidad con Xbox Cloud Gaming.',
        details: ['Controllers Touch Plus', 'Seguimiento manos y ojos', 'Espacio de juego Guardian'],
        price: 649,
        priceLabel: 'USD 649'
      }
    ]
  },
  {
    id: 'wearables',
    title: 'Wearables',
    icon: '⌚',
    accent: 'linear-gradient(120deg, rgba(6,182,212,0.35), rgba(59, 130, 246, 0.2))',
    items: [
      {
        id: 'apple-watch-ultra-3',
        name: 'Apple Watch Ultra 3 LTE',
        highlight: 'Caja titanio 49 mm • Profundímetro',
        description: 'Preparado para expediciones con brújula mejorada, métricas en tiempo real y batería de 72 h en modo aventura.',
        details: ['Dual-frequency GPS', 'Pantalla Sapphire 3,000 nits', 'Botón Acción programable'],
        price: 899,
        priceLabel: 'USD 899'
      },
      {
        id: 'garmin-epix-pro',
        name: 'Garmin Epix Pro (Gen 2)',
        highlight: 'Mapas TopoActive • Linterna LED',
        description: 'Reloj multideporte con métricas avanzadas de entrenamiento y VO2 Max.',
        details: ['Hasta 31 días de batería', 'Carga solar', 'Sensor SpO2 + HRV'],
        price: 999,
        priceLabel: 'USD 999'
      },
      {
        id: 'whoop-5-strap',
        name: 'Whoop Strap 5.0',
        highlight: 'Coaching diario • Suscripción incluida',
        description: 'Pulsera para optimizar recuperación, sueño y carga cardiovascular con reporte diario personalizado.',
        details: ['Sensor óptico multi-longitud', 'Sumergible 10 m', 'Correas intercambiables'],
        price: 359,
        priceLabel: 'USD 359'
      },
      {
        id: 'sony-qx-kaleido',
        name: 'Sony QX Kaleido Lens AR',
        highlight: 'Micro-OLED 4K • Spatial Audio',
        description: 'Lentes AR para productividad con integración con Xperia y soporte para controlador de gestos.',
        details: ['Batería intercambiable', 'Trackpad lateral', 'Modos privacidad'],
        price: 1199,
        priceLabel: 'USD 1,199'
      }
    ]
  }
];

export default catalogCategories;
