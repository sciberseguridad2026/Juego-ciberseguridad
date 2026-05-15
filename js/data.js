const preguntas = [

    {
        "categoria": "Dark web",
        "palabra": "SURFACE WEB",
        "enunciado": "Capa del internet que usamos todos los días (Google, YouTube) y solo representa el 4%.",
        "retroalimentacion": "Es la \"punta del iceberg\", es la parte más pequeña del internet porque solo incluye lo que buscadores como Google o Bing pueden encontrar y mostrar públicamente."
    },

    {
        "categoria": "Dark web",
        "palabra": "TOR",
        "enunciado": "Es el nombre del navegador más famoso para entrar a la Dark Web.",
        "retroalimentacion": "Significa The Onion Router. Es un software gratuito y de código abierto que permite que las personas naveguen de forma privada, evitando que se rastree su ubicación o su historial."
    },
    
    {
        "categoria": "Dark web",
        "palabra": "ONION ROUTING",
        "enunciado": "Tipo de enrutamiento que protege el anonimato usando \"capas\", como una verdura.",
        "retroalimentacion": "Se llama así porque los datos se envuelven en varias \"capas\" de cifrado. Cada vez que la información pasa por un servidor, se quita una capa (como en una cebolla) hasta llegar al destino."
    },
    {
        "categoria": "Dark web",
        "palabra": "ONION",
        "enunciado": "Extensión especial que utilizan las páginas en la Dark Web en lugar de .com o .org.",
        "retroalimentacion": "A diferencia de los dominios normales, los sitios .onion no son accesibles desde Chrome o Safari estándar. Son direcciones complejas generadas automáticamente para mantener el sitio oculto."
    },
    {
        "categoria": "Dark web",
        "palabra": "DEEPWEB",
        "enunciado": "El 96% del internet que no está indexado (correos, bancos) se llama...",
        "retroalimentacion": "¡No es peligrosa! Aquí es donde guardas tus fotos privadas de la nube, tus estados de cuenta bancarios y tus correos. No es que sea mala, es que es información privada que no debe salir en Google."
    },
    {
        "categoria": "Dark web",
        "palabra": "CIFRADO",
        "enunciado": "Técnica de seguridad que oculta el mensaje original para que solo el destinatario lo lea.",
        "retroalimentacion": "Es la base de la ciberseguridad. Convierte la información en un código secreto. En la Dark Web, cada nodo solo puede descifrar la capa necesaria para saber a dónde enviar el paquete de datos a continuación."
    },
    {
        "categoria": "Dark web",
        "palabra": "NODOS",
        "enunciado": "Nombre que reciben los puntos de conexión por donde rebota la señal en la red Tor.",
        "retroalimentacion": "Imagina que son \"estaciones de relevo\". En lugar de ir directo de tu PC al servidor, la información salta entre tres nodos distintos (entrada, medio y salida) para que nadie sepa la ruta completa."
    },
    {
        "categoria": "Dark web",
        "palabra": "FILTRACION",
        "enunciado": "Cuando los datos privados de una empresa se publican sin permiso, decimos que hubo una...",
        "retroalimentacion": "En ciberseguridad, se monitorea la Dark Web para buscar bases de datos robadas. Si un experto encuentra contraseñas de una empresa ahí, puede avisarles antes de que los delincuentes las usen."
    },
    {
        "categoria": "Dark web",
        "palabra": "RAMSOMWARE",
        "enunciado": "Tipo de software malicioso que secuestra datos y cuyos grupos operan en la Dark Web.",
        "retroalimentacion": "Es un ataque donde los hackers bloquean tus archivos y piden dinero (rescate) para liberarlos. Los atacantes suelen usar la Dark Web para comunicarse sin ser atrapados por la policía."
    },
    {
        "categoria": "Dark web",
        "palabra": "ANONIMATO",
        "enunciado": "El principal objetivo de usar herramientas como Tor para navegar es mantener el...",
        "retroalimentacion": "Es el concepto clave. Mientras que la privacidad es que no vean qué haces, el anonimato es que no sepan quién eres. Es una herramienta vital para periodistas o personas en países con censura."
    },
    {
        "categoria": "Cibercrimen",
        "palabra": "CIBERCRIMEN",
        "enunciado": "Delito que usa computadoras o redes para robar, extorsionar o dañar.",
        "retroalimentacion": "No es solo \"hackear\". Incluye cualquier delito tradicional (robo, estafa, acoso) pero potenciado por la tecnología, lo que permite a los criminales actuar desde el otro lado del mundo."
    },
    {
        "categoria": "Cibercrimen",
        "palabra": "PHISHING",
        "enunciado": "Engaño por correo o mensaje para robar contraseñas simulando ser un banco.",
        "retroalimentacion": "Viene de la palabra \"fishing\" (pescar). El criminal lanza un \"anzuelo\" (un link falso) esperando que algún usuario \"muerda\" y entregue sus datos personales por error."
    },    
    
    {
        "categoria": "Cibercrimen",
        "palabra": "BOTNET",
        "enunciado": "Alquiler de una red de computadoras infectadas para lanzar ataques masivos.",
        "retroalimentacion": "Es un \"ejército\" de computadoras (zombies) controladas remotamente. Muchas personas tienen sus PCs infectadas y forman parte de una botnet sin saberlo, ayudando a atacar sitios web."
    },    
    
    {
        "categoria": "Cibercrimen",
        "palabra": "CAAS",
        "enunciado": "Modelo de negocio donde los criminales alquilan software para atacar a otros.",
        "retroalimentacion": "Significa Cybercrime-as-a-Service. Hoy en día, un criminal no necesita saber programar; simplemente paga una \"suscripción\" en la Dark Web para que otros le den las herramientas para atacar."
    },    
    
    { 
        "categoria": "Cibercrimen",
        "palabra": "BACKDOOR",
        "enunciado": "Puerta secreta que dejan los hackers para entrar a un sistema cuando quieran.",
        "retroalimentacion": "Traducido como \"puerta trasera\". Es una vulnerabilidad creada a propósito para saltarse la seguridad normal. Es como si un ladrón dejara una ventana abierta para volver más tarde."
    },    
    
    {
        "categoria": "Cibercrimen",
        "palabra": "ESPIONAJE",
        "enunciado": "Robo de secretos comerciales o propiedad intelectual entre grandes empresas.",
        "retroalimentacion": "El espionaje industrial busca robar la \"receta secreta\" de la competencia. No buscan dinero inmediato, sino la ventaja tecnológica de una empresa."
    },    
    
    {
        "categoria": "Cibercrimen",
        "palabra": "CIBERGUERRA",
        "enunciado": "Ataques lanzados entre países para dañar servicios como la luz o el agua.",
        "retroalimentacion": "En el mundo moderno, las guerras no son solo físicas. Un ataque digital puede apagar hospitales o sistemas eléctricos de un país entero, causando caos sin disparar una sola bala."
    },    
    
    {
        "categoria": "Cibercrimen",
        "palabra": "INYECCION",
        "enunciado": "Ataque que consiste en inyectar código malicioso en una base de datos.",
        "retroalimentacion": "Es como \"engañar\" a un sitio web para que ejecute órdenes que no debería. El atacante escribe código en un formulario (como el de contacto) para robar toda la base de datos de usuarios."
    },    
    
    {
        "categoria": "Cibercrimen",
        "palabra": "HACKTIVISTA",
        "enunciado": "Persona que realiza ciberataques motivada por causas políticas o sociales.",
        "retroalimentacion": "Es la unión de \"hacker\" y \"activista\". Estos grupos atacan sitios de gobiernos o empresas para protestar o difundir un mensaje, como los famosos \"Anonymous\"."
    },    
    
    {
        "categoria": "Cibercrimen",
        "palabra": "MALWARE",
        "enunciado": "Programa diseñado para infiltrarse o dañar un dispositivo sin permiso.",
        "retroalimentacion": "Es el término general para \"Software Malicioso\". Incluye virus, troyanos, gusanos y cualquier programa que tenga la intención de hacer algo malo en tu dispositivo."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "INGENIERIA SOCIAL",
        "enunciado": "Concepto que define el engaño a personas para que revelen datos; el hacking humano.",
        "retroalimentacion": "Es el arte de manipular. Los atacantes saben que es más fácil engañar a una persona para que dé su contraseña que intentar \"romper\" un sistema de seguridad avanzado."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "INVESTIGACION",
        "enunciado": "Etapa inicial donde el atacante recolecta información sobre su víctima.",
        "retroalimentacion": "Los atacantes revisan redes sociales como Instagram o LinkedIn para saber tus gustos, dónde trabajas o quiénes son tus amigos antes de hablarte."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "URGENCIA",
        "enunciado": "Sentimiento que usan los hackers para que la víctima no piense y actúe rápido.",
        "retroalimentacion": "Si recibes un mensaje que dice \"¡Tu cuenta será borrada en 5 minutos!\", es una señal de alerta. Los hackers usan la presión del tiempo para que cometas errores."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "ENGANCHE",
        "enunciado": "Nombre de la fase donde se contacta a la víctima y se crea una historia creíble.",
        "retroalimentacion": "Aquí es donde el hacker \"se pone la máscara\". Crea una identidad falsa convincente para que parezca que la interacción es normal y segura."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "EXPLOTACION",
        "enunciado": "Es la fase final donde el atacante logra que la víctima entregue sus claves.",
        "retroalimentacion": "Es el momento de la verdad. Una vez que bajaste la guardia, el atacante te pedirá el código de verificación de WhatsApp o que instales un programa \"para ayudarte\"."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "CURIOSIDAD",
        "enunciado": "Debilidad psicológica que nos hace querer saber más (y dar clic en links extraños).",
        "retroalimentacion": "Muchos caen al ver mensajes como \"¡No vas a creer lo que dicen de ti en esta foto!\". El deseo de saber qué es nos hace ignorar las señales de peligro."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "RECONNAISSANCE",
        "enunciado": "Palabra en inglés para la fase de reconocimiento o recolección de datos.",
        "retroalimentacion": "Es un término militar usado en ciberseguridad. Significa observar el terreno. Cuanta más información pública compartas en internet, más fácil será este paso para el atacante."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "FRAUDE",
        "enunciado": "El atacante finge ser alguien de confianza (como un técnico) para realizar el...",
        "retroalimentacion": "La ingeniería social es la herramienta, pero el objetivo final suele ser el fraude: robar dinero, cuentas de juegos o identidades digitales."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "HOOK",
        "enunciado": "El anzuelo o historia falsa que usa el atacante se conoce en inglés como...",
        "retroalimentacion": "El \"Hook\" es la carnada. Un buen atacante diseña un anzuelo personalizado basado en lo que aprendió de ti durante la fase de investigación."
    },    
    
    {
        "categoria": "Ingenieria Social",
        "palabra": "CONFIANZA",
        "enunciado": "Para que la ingeniería social funcione, el atacante debe ganarse primero tu...",
        "retroalimentacion": "La ingeniería social abusa de la bondad de las personas. Por eso, siempre debemos verificar la identidad de quien nos pide algo, incluso si parece alguien conocido."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "PHISHING",
        "enunciado": "Técnica que usa un anzuelo (mensaje falso) para que entregues tus datos.",
        "retroalimentacion": "Viene de \"fishing\" (pescar). El atacante lanza miles de anzuelos al azar esperando que algún usuario caiga y entregue sus credenciales de forma voluntaria pero engañada."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "SPEAR PHISHING",
        "enunciado": "Tipo de Phishing dirigido a una persona específica con datos reales.",
        "retroalimentacion": "A diferencia del masivo, el \"Spear\" (arpón) es preciso. El atacante usa tu nombre o información de tu trabajo para que el engaño sea mucho más difícil de detectar."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "WHALING",
        "enunciado": "Ataque de Phishing dirigido exclusivamente a grandes jefes o CEOs.",
        "retroalimentacion": "Se llama \"pesca de ballenas\" porque el objetivo es un pez gordo (ejecutivos). Una sola víctima en este nivel puede significar pérdidas de millones de dólares para una empresa."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "CLONE PHISHING",
        "enunciado": "Cuando el atacante copia un correo real y solo cambia el link por uno malo.",
        "retroalimentacion": "Es muy peligroso porque el correo se ve idéntico a uno que ya recibiste. El atacante aprovecha que ya confías en ese remitente para enviarte una versión infectada."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "TYPOSQUATTING",
        "enunciado": "Registrar dominios con errores ortográficos como g00gle.com para engañar.",
        "retroalimentacion": "Los atacantes compran nombres de sitios web que se escriben casi igual al real, aprovechando que escribimos rápido o que no nos fijamos en detalles como un \"0\" en lugar de una \"o\"."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "ACORTADORES",
        "enunciado": "Herramientas como Bit.ly que se usan para esconder la dirección real de un link.",
        "retroalimentacion": "Aunque sirven para ahorrar espacio, en ciberseguridad son un riesgo porque ocultan el destino final. Siempre hay que desconfiar de links tipo bit.ly si vienen de desconocidos."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "WEB CLONADA",
        "enunciado": "Copia exacta de una página web hecha para que pongas tu clave sin dudar.",
        "retroalimentacion": "Visualmente son perfectas. Tienen los mismos logos y colores que la página real, pero su único propósito es enviar lo que escribas directamente a la base de datos del hacker."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "SUBDOMINIO",
        "enunciado": "Parte de una URL que nos engaña (ej: banco.seguridad-falsa.com).",
        "retroalimentacion": "Lo más importante en un link es lo que está justo antes del .com o .org. Si dice banco.seguridad.com, el dueño del sitio es seguridad.com, no el banco."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "EMAIL",
        "enunciado": "El canal más usado para enviar ataques de Phishing masivos.",
        "retroalimentacion": "Es la vía principal de ataque. Un consejo de oro: las empresas serias nunca te pedirán contraseñas o datos sensibles por correo electrónico de forma inesperada."
    },    
    
    {
        "categoria": "Phishing",
        "palabra": "CLIC",
        "enunciado": "Es la acción que el hacker quiere que hagas sobre el enlace malicioso.",
        "retroalimentacion": "¡El momento crítico! Los atacantes usan botones llamativos o amenazas para presionarte. Antes de dar clic, siempre pasa el mouse por encima del link para ver la dirección real abajo."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "WHITE HAT",
        "enunciado": "Hacker bueno que usa sus conocimientos para proteger en lugar de robar.",
        "retroalimentacion": "En las películas antiguas del oeste, los buenos usaban sombreros blancos. En ciberseguridad, un White Hat es un profesional que ayuda a las empresas a ser más seguras."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "PERMISO",
        "enunciado": "Documento legal que autoriza al hacker ético a realizar los ataques.",
        "retroalimentacion": "Esta es la diferencia principal entre un criminal y un profesional. Sin un permiso escrito, entrar en un sistema ajeno es ilegal, incluso si tus intenciones son \"ayudar\"."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "SCOPE",
        "enunciado": "El contrato que define qué partes de la empresa se pueden atacar y qué no.",
        "retroalimentacion": "Traducido como alcance. Define las reglas del juego. Por ejemplo: \"Puedes atacar la web, pero no toques los servidores donde se pagan las nóminas\"."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "REPORTE",
        "enunciado": "Documento final con todas las fallas encontradas y cómo arreglarlas.",
        "retroalimentacion": "El trabajo de un hacker ético no termina cuando entra al sistema, sino cuando explica cómo entró y cómo evitar que otros lo hagan. Es el manual de reparaciones para la empresa."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "VULNERABILIDAD",
        "enunciado": "Nombre técnico de las  puertas abiertas o fallos de seguridad.",
        "retroalimentacion": "Es una debilidad o un error en el código de un programa que puede ser aprovechado. El hacker ético las busca antes de que los criminales las encuentren."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "PARCHE",
        "enunciado": "Actualización de software que sirve para tapar un hueco de seguridad.",
        "retroalimentacion": "Al igual que en la ropa, un parche de seguridad \"tapa el agujero\". Mantener tus apps actualizadas es la mejor forma de recibir estos parches y estar protegido."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "INYECCION SQL",
        "enunciado": "Ataque que intenta meter código malicioso en formularios de bases de datos.",
        "retroalimentacion": "Es un truco donde el hacker escribe comandos en lugar de texto en un cuadro de \"usuario\" o \"contraseña\" para confundir a la base de datos y que lo deje pasar."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "PEOR DEFECTO",
        "enunciado": "Error de seguridad que ocurre por dejar la contraseña que viene de fábrica.",
        "retroalimentacion": "Muchos dispositivos vienen con la clave \"admin\" o \"1234\". Los hackers éticos revisan esto porque es la forma más fácil y común en la que entran los delincuentes."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "FUGA DE DATOS",
        "enunciado": "Cuando información privada queda expuesta sin querer en internet.",
        "retroalimentacion": "A veces no es un hackeo, sino un error humano: alguien dejó una carpeta abierta en la nube sin contraseña. El hacker ético ayuda a detectar estos descuidos."
    },    
    
    {
        "categoria": "Hacking ético",
        "palabra": "PETESTING",
        "enunciado": "Los hackers éticos son contratados para hacer un... (Prueba de intrusión).",
        "retroalimentacion": "Viene de Penetration Testing. Es un ataque simulado y controlado para ver si las defensas de una organización realmente funcionan frente a un ataque real."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "FORENCE",
        "enunciado": "Disciplina que recolecta y analiza evidencias digitales para un juicio.",
        "retroalimentacion": "Así como un médico forense analiza un cuerpo, un informático forense analiza dispositivos. Su meta es reconstruir los hechos para que la evidencia sirva en una corte legal."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "CADENA DE CUSTODIA",
        "enunciado": "Registro que detalla quién tuvo la evidencia y qué hizo con ella.",
        "retroalimentacion": "Es vital. Si no se sabe quién tocó un USB o dónde estuvo guardado, un abogado podría decir que la evidencia fue plantada o alterada, y el caso se caería."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "HASH",
        "enunciado": "Huella digital de un archivo que prueba que no ha sido alterado.",
        "retroalimentacion": "Es pura matemática. Si cambias un solo punto en un documento de mil páginas, el código Hash cambia por completo. Es la prueba definitiva de que los datos son íntegros."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "IMAGEN FORENCE",
        "enunciado": "Copia exacta bit a bit de un disco duro para no dañar el original.",
        "retroalimentacion": "Un forense nunca trabaja sobre el disco original del sospechoso. Hace una copia perfecta para poder explorar sin riesgo de borrar o modificar nada por accidente."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "RAM",
        "enunciado": "Memoria volátil que debe capturarse antes de apagar la computadora.",
        "retroalimentacion": "La memoria RAM es \"volátil\". Si un criminal estaba chateando y apagas la PC, esa evidencia se borra para siempre. Por eso, el forense captura la RAM mientras el equipo está encendido."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "BLOQUEADOR",
        "enunciado": "Hardware que impide que el sistema escriba datos en el disco analizado.",
        "retroalimentacion": "Es un dispositivo físico. Imagina que es un candado: deja que la computadora lea la información del disco, pero bloquea físicamente cualquier intento de escribir o guardar algo nuevo."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "METADATOS",
        "enunciado": "Datos ocultos en archivos, como la ubicación GPS de una foto.",
        "retroalimentacion": "Son datos sobre los datos. Una foto no es solo una imagen; contiene la hora exacta, el modelo de cámara y, a veces, las coordenadas exactas de dónde fue tomada."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "PERICIAL",
        "enunciado": "El informe final que se entrega a un juez o abogado se llama informe...",
        "retroalimentacion": "Un juez no tiene por qué ser experto en computadoras. El perito traduce los hallazgos técnicos a un lenguaje sencillo que explique quién hizo qué y cuándo."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "WIRESHARK",
        "enunciado": "Herramienta usada para capturar y analizar el tráfico de una red.",
        "retroalimentacion": "Es como un microscopio para el internet. Permite ver cada paquete de datos que entra y sale de una computadora, ayudando a detectar comunicaciones con servidores criminales."
    },    
    
    {
        "categoria": "Informática forense",
        "palabra": "AUTOPSS",
        "enunciado": "Plataforma famosa para analizar archivos y recuperar datos borrados.",
        "retroalimentacion": "Es una de las herramientas más usadas en el mundo. Permite buscar palabras clave en miles de archivos a la vez y recuperar fotos o documentos que el criminal creyó haber borrado."
    },    
    
    {
        "categoria": "Ciberespionaje",
        "palabra": "ATP",
        "enunciado": "¿Cómo se llaman los grupos de amenaza patrocinados por estados que realizan ciberespionaje avanzado?",
        "retroalimentacion": "Los APT (Advanced Persistent Threats) son actores estatales que realizan espionaje digital sostenido y encubierto."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "SPEAR PHISHING",
        "enunciado": "¿Qué tipo de phishing está dirigido específicamente a una persona u organización?",
        "retroalimentacion": "A diferencia del phishing masivo, el spear phishing es personalizado con datos reales de la víctima para parecer legítimo."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "ZERODAY",
        "enunciado": "¿Cómo se llaman las vulnerabilidades desconocidas por el fabricante que explotan los atacantes?",
        "retroalimentacion": "Son fallos sin parche disponible; muy valiosos en ciberespionaje porque el fabricante no puede defenderse aún."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "OSINT",
        "enunciado": "¿Qué técnica de recolección de información usa únicamente fuentes públicas y abiertas?",
        "retroalimentacion": "El OSINT (Open Source Intelligence) extrae datos de redes sociales, registros públicos y foros sin acceso ilegal."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "FIRMWARE",
        "enunciado": "¿En qué parte del hardware se pueden instalar implantes muy difíciles de eliminar?",
        "retroalimentacion": "Los implantes de firmware persisten aunque se reinstale el sistema operativo, lo que los hace extremadamente peligrosos."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "CADENA DE SUMINISTRO",
        "enunciado": "¿Qué tipo de ataques comprometen el software legítimo durante su proceso de distribución?",
        "retroalimentacion": "Estos ataques infectan el software antes de llegar al usuario final, como ocurrió con el caso SolarWinds."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "IOC",
        "enunciado": "¿Qué sigla describe los indicadores técnicos que delatan la presencia de un APT en una red?",
        "retroalimentacion": "Los IOC (Indicators of Compromise) son artefactos como IPs, dominios o hashes asociados a atacantes conocidos."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "INUSUAL",
        "enunciado": "¿Qué tipo de tráfico de red hacia servidores desconocidos puede indicar robo de información?",
        "retroalimentacion": "El tráfico inusual hacia IPs externas desconocidas es una señal clásica de exfiltración de datos por un atacante."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "ATIPICOS",
        "enunciado": "¿Qué tipo de accesos generan alertas cuando ocurren fuera del horario laboral normal?",
        "retroalimentacion": "Los accesos en horarios atípicos son un indicador clave de credenciales comprometidas o intrusión activa."
    },

    {
        "categoria": "Ciberespionaje",
        "palabra": "INTERCEPCION",
        "enunciado": "¿Qué técnica permite a los espías leer mensajes y llamadas sin que las partes lo sepan?",
        "retroalimentacion": "La interceptación de comunicaciones es una técnica central del ciberespionaje estatal para obtener información clasificada."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "WIPER",
        "enunciado": "¿Qué tipo de malware destruye datos en lugar de cifrarlos para pedir rescate?",
        "retroalimentacion": "Los wipers como NotPetya o HermeticWiper borran datos permanentemente; son armas de sabotaje, no de extorsión."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "TALLIN",
        "enunciado": "¿Qué documento internacional define cuándo un ciberataque puede considerarse acto de guerra?",
        "retroalimentacion": "El Manual de Tallin es el marco legal de referencia sobre ciberoperaciones bajo el derecho internacional humanitario."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "BOTNET",
        "enunciado": "¿Qué red de dispositivos infectados se usa para lanzar ataques masivos de denegación de servicio?",
        "retroalimentacion": "Las botnets coordinan miles de equipos comprometidos para saturar servidores con tráfico y dejarlos inaccesibles."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "NOTPETYA",
        "enunciado": "¿Qué wiper se disfrazó de ransomware en 2017 y causó miles de millones en daños globales?",
        "retroalimentacion": "NotPetya afectó empresas en todo el mundo; aunque parecía ransomware, su objetivo era destruir datos, no cobrar rescate."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "ATRIBUCION",
        "enunciado": "¿Qué dificultad principal existe al intentar identificar al autor de un ciberataque estatal?",
        "retroalimentacion": "La atribución es compleja porque los atacantes usan proxies, VPNs y herramientas de terceros para ocultar su origen real."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "ELÉCTRICA",
        "enunciado": "¿Qué infraestructura, si es atacada, genera un efecto en cascada sobre hospitales, agua y transporte?",
        "retroalimentacion": "La red eléctrica es la infraestructura más crítica; su caída arrastra todos los demás servicios esenciales."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "WORM",
        "enunciado": "¿Qué tipo de malware se propaga autónomamente por redes para destruir sistemas?",
        "retroalimentacion": "Los worms destructivos se replican solos por la red sin intervención humana, pudiendo sabotear infraestructura crítica."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "DAÑO",
        "enunciado": "¿Qué diferencia principal existe entre la guerra cibernética y el ciberespionaje en sus objetivos?",
        "retroalimentacion": "La guerra cibernética busca causar daño operacional real (apagar, destruir), mientras el espionaje solo recolecta información."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "ATRIBUCION",
        "enunciado": "¿Qué aspecto del marco legal de la guerra cibernética sigue siendo ambiguo según el Manual de Tallin?",
        "retroalimentacion": "Sin atribución clara, es difícil aplicar el derecho internacional, ya que ningún estado suele admitir sus ciberataques."
    },

    {
        "categoria": "Guerras cibernéticas",
        "palabra": "SATELITAL",
        "enunciado": "¿Qué tipo de infraestructura satelital también es objetivo en conflictos de guerra cibernética?",
        "retroalimentacion": "Comprometer satélites afecta GPS, comunicaciones militares e inteligencia de imágenes, con impacto estratégico global."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "TTP",
        "enunciado": "¿Qué sigla describe las Tácticas, Técnicas y Procedimientos que simula el Red Team?",
        "retroalimentacion": "Las TTP describen el comportamiento de un atacante real; el Red Team las imita para hacer pruebas lo más realistas posible."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "COBALT STRIKE",
        "enunciado": "¿Qué herramienta comercial de simulación de amenazas es comúnmente usada por equipos Red Team?",
        "retroalimentacion": "Cobalt Strike es una plataforma profesional que simula adversarios avanzados (APTs) con capacidades de post-explotación."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "PURPLE TEAM",
        "enunciado": "¿Qué enfoque facilita la colaboración entre atacantes y defensores para maximizar el aprendizaje?",
        "retroalimentacion": "El Purple Team actúa como puente entre Red y Blue, compartiendo hallazgos en tiempo real para mejorar defensas."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "SPLUNK",
        "enunciado": "¿Qué plataforma de análisis de logs usa típicamente el Blue Team para detectar amenazas?",
        "retroalimentacion": "Splunk es un SIEM líder que centraliza logs y permite detectar anomalías de seguridad en tiempo real."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "INGENIERÍA SOCIAL",
        "enunciado": "¿Qué técnica usa el Red Team para manipular psicológicamente a empleados y obtener acceso?",
        "retroalimentacion": "La ingeniería social explota la confianza humana y suele ser más efectiva que atacar vulnerabilidades técnicas directamente."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "THREAT HUNTING",
        "enunciado": "¿Qué actividad proactiva del Blue Team busca amenazas ocultas antes de que generen alertas automáticas?",
        "retroalimentacion": "El threat hunting es la búsqueda activa de adversarios que aún no han disparado ninguna alerta en los sistemas de detección."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "TABLETOP",
        "enunciado": "¿Qué tipo de ejercicio simula incidentes de seguridad solo mediante discusión, sin atacar sistemas reales?",
        "retroalimentacion": "Los ejercicios tabletop prueban la respuesta a incidentes discutiendo escenarios hipotéticos sin riesgo operacional real."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "EMPIRE",
        "enunciado": "¿Qué herramienta open-source de post-explotación usa el Red Team en sus simulaciones?",
        "retroalimentacion": "Empire es un framework de post-explotación en PowerShell/Python ampliamente usado en ejercicios ofensivos de Red Team."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "EDR",
        "enunciado": "¿Qué herramienta de detección y respuesta en endpoints opera el Blue Team para proteger dispositivos?",
        "retroalimentacion": "Un EDR (Endpoint Detection and Response) monitorea comportamientos sospechosos en computadoras en tiempo real para responder rápidamente."
    },

    {
        "categoria": "Red team vs blue team",
        "palabra": "SIEM",
        "enunciado": "¿Qué sistema centraliza la detección de eventos de seguridad y correlaciona logs?",
        "retroalimentacion": "El SIEM (Security Information and Event Management) agrega y correlaciona logs de toda la infraestructura para detectar incidentes."
    },

    {
        "categoria": "Camfecting",
        "palabra": "RAT",
        "enunciado": "¿Qué tipo de malware permite al atacante controlar remotamente la cámara de la víctima?",
        "retroalimentacion": "Un RAT (Remote Access Trojan) da control total del equipo al atacante, incluyendo cámara, micrófono y archivos."
    },

    {
        "categoria": "Camfecting",
        "palabra": "LED",
        "enunciado": "¿Qué señal visual en la cámara puede alertar que está siendo usada sin autorización?",
        "retroalimentacion": "El LED encendido sin razón aparente es una señal de que un proceso oculto está activando la cámara en segundo plano."
    },

    {
        "categoria": "Camfecting",
        "palabra": "SEXTORSION",
        "enunciado": "¿Qué tipo de extorsión amenaza con publicar imágenes íntimas capturadas sin consentimiento?",
        "retroalimentacion": "La sextorsión combina vigilancia no consentida con chantaje económico y es un delito grave en la mayoría de países."
    },

    {
        "categoria": "Camfecting",
        "palabra": "ANYDESK",
        "enunciado": "¿Qué herramientas legítimas de soporte remoto usan los atacantes en fraudes de asistencia técnica falsa?",
        "retroalimentacion": "AnyDesk y TeamViewer son herramientas legítimas que los atacantes abusan haciéndose pasar por soporte técnico de confianza."
    },

    {
        "categoria": "Camfecting",
        "palabra": "DARKCOMET",
        "enunciado": "¿Qué RAT clásico fue muy usado para espiar víctimas a través de su cámara web?",
        "retroalimentacion": "DarkComet fue uno de los primeros RATs populares en foros underground, usado masivamente para camfecting y espionaje."
    },

    {
        "categoria": "Camfecting",
        "palabra": "CPU",
        "enunciado": "¿Qué recurso del equipo puede aumentar de forma inusual cuando un RAT transmite video en secreto?",
        "retroalimentacion": "El alto consumo de CPU sin causa aparente puede indicar que un proceso oculto está procesando y enviando video al atacante."
    },

    {
        "categoria": "Camfecting",
        "palabra": "CUBRIR",
        "enunciado": "¿Qué medida física simple e infalible protege la privacidad de la cámara web?",
        "retroalimentacion": "Cubrir físicamente la cámara con una pestaña o tapa es la protección más simple e infalible contra el camfecting."
    },

    {
        "categoria": "Camfecting",
        "palabra": "FIRMWARE",
        "enunciado": "¿Qué tipo de vulnerabilidades en cámaras IP permiten acceso remoto sin infectar el PC?",
        "retroalimentacion": "Las fallas en el firmware de cámaras IP permiten acceso directo sin necesidad de instalar malware en el equipo de la víctima."
    },

    {
        "categoria": "Camfecting",
        "palabra": "PERMISOS",
        "enunciado": "¿Qué se debe revisar en las aplicaciones instaladas para reducir el riesgo de camfecting?",
        "retroalimentacion": "Revisar y revocar permisos de cámara a apps que no los necesiten reduce significativamente la superficie de ataque."
    },

    {
        "categoria": "Camfecting",
        "palabra": "INFORMATICO",
        "enunciado": "¿Qué tipo de delito constituye la distribución de imágenes íntimas capturadas sin consentimiento?",
        "retroalimentacion": "Distribuir imágenes íntimas sin consentimiento es un delito informático y una violación grave a la intimidad en la mayoría de jurisdicciones."
    },

    {
        "categoria": "Spoofing",
        "palabra": "IP",
        "enunciado": "¿Qué tipo de spoofing falsifica la dirección de origen de los paquetes para ocultar ataques DDoS?",
        "retroalimentacion": "El IP spoofing cambia la dirección de origen para anonimizar al atacante o amplificar el volumen de ataques de denegación de servicio."
    },

    {
        "categoria": "Spoofing",
        "palabra": "DNS",
        "enunciado": "¿Qué tipo de spoofing corrompe la caché DNS para redirigir usuarios a sitios falsos?",
        "retroalimentacion": "El DNS poisoning hace que la víctima llegue a un sitio fraudulento aunque escriba correctamente la URL en su navegador."
    },

    {
        "categoria": "Spoofing",
        "palabra": "DNSSEC",
        "enunciado": "¿Qué protocolo de seguridad DNS previene el envenenamiento de caché mediante firmas digitales?",
        "retroalimentacion": "DNSSEC firma criptográficamente las respuestas DNS, impidiendo que atacantes inyecten registros falsos en la caché."
    },

    {
        "categoria": "Spoofing",
        "palabra": "SPF",
        "enunciado": "¿Qué registro de correo verifica qué servidores están autorizados a enviar emails de un dominio?",
        "retroalimentacion": "SPF (Sender Policy Framework) lista los servidores legítimos de un dominio, reduciendo el email spoofing de forma significativa."
    },

    {
        "categoria": "Spoofing",
        "palabra": "DKIM",
        "enunciado": "¿Qué estándar firma digitalmente el contenido del correo para verificar que no fue alterado en tránsito?",
        "retroalimentacion": "DKIM añade una firma criptográfica al correo; el receptor verifica que el mensaje no fue modificado durante su envío."
    },

    {
        "categoria": "Spoofing",
        "palabra": "DMARC",
        "enunciado": "¿Qué política combina SPF y DKIM para indicar qué hacer con correos que no superen la autenticación?",
        "retroalimentacion": "DMARC permite al dueño del dominio indicar si los correos que fallen SPF/DKIM deben rechazarse o ponerse en cuarentena."
    },

    {
        "categoria": "Spoofing",
        "palabra": "FROM",
        "enunciado": "¿Qué campo del correo electrónico manipula el email spoofing para parecer un remitente legítimo?",
        "retroalimentacion": "El campo \"From\" puede falsificarse fácilmente sin autenticación, haciendo parecer que el correo viene de una entidad confiable."
    },

    {
        "categoria": "Spoofing",
        "palabra": "CALLER ID",
        "enunciado": "¿Qué tipo de spoofing falsifica el número telefónico visible para engañar en ataques de vishing?",
        "retroalimentacion": "El Caller ID spoofing se usa en vishing (phishing por voz) para aparecer como banco u organización confiable ante la víctima."
    },

    {
        "categoria": "Spoofing",
        "palabra": "GPS",
        "enunciado": "¿Qué tipo de spoofing puede desorientar barcos, drones o vehículos autónomos con señales falsas?",
        "retroalimentacion": "El GPS spoofing emite señales que hacen creer al dispositivo que está en otra ubicación, con consecuencias graves para navegación y logística."
    },

    {
        "categoria": "Spoofing",
        "palabra": "INGRESS TO EGRESS",
        "enunciado": "¿Qué tipo de filtros en routers bloquean paquetes con direcciones IP falsificadas?",
        "retroalimentacion": "Los filtros de ingress/egress descartan paquetes cuya IP de origen no corresponde al rango esperado, mitigando el IP spoofing."
    },

    {
        "categoria": "Honeypots",
        "palabra": "COWRIE",
        "enunciado": "¿Qué herramienta honeypot simula un servidor SSH/Telnet vulnerable para registrar ataques?",
        "retroalimentacion": "Cowrie registra todos los comandos ejecutados por el atacante, revelando sus herramientas, técnicas y objetivos reales."
    },

    {
        "categoria": "Honeypots",
        "palabra": "HONEYNET",
        "enunciado": "¿Cómo se llama una red completa de honeypots interconectados para estudiar ataques complejos?",
        "retroalimentacion": "Una honeynet simula una red real completa, permitiendo estudiar cómo los atacantes se mueven lateralmente entre sistemas."
    },

    {
        "categoria": "Honeypots",
        "palabra": "LOW-INTERACTION",
        "enunciado": "¿Qué tipo de honeypot emula servicios básicos con bajo riesgo para el entorno real?",
        "retroalimentacion": "Los honeypots low-interaction son seguros y fáciles de gestionar, aunque capturan menos detalles sobre el comportamiento del atacante."
    },

    {
        "categoria": "Honeypots",
        "palabra": "T-POT",
        "enunciado": "¿Qué plataforma integra múltiples tipos de honeypots en un solo sistema fácil de desplegar?",
        "retroalimentacion": "T-Pot combina Cowrie, Dionaea, Glastopf y más en una sola plataforma con visualización de ataques en tiempo real."
    },

    {
        "categoria": "Honeypots",
        "palabra": "DIONAEA",
        "enunciado": "¿Qué honeypot está diseñado específicamente para capturar muestras de malware que lo ataquen?",
        "retroalimentacion": "Dionaea emula servicios vulnerables para atraer malware y capturar muestras automáticamente para análisis forense posterior."
    },

    {
        "categoria": "Honeypots",
        "palabra": "HONEY TOKENS",
        "enunciado": "¿Cómo se llaman las credenciales o archivos falsos plantados en sistemas reales para detectar intrusos?",
        "retroalimentacion": "Si alguien usa un honey token, es señal inmediata de que hay un intruso activo que ha accedido a información interna."
    },

    {
        "categoria": "Honeypots",
        "palabra": "ENTRAPMENT",
        "enunciado": "¿Qué consideración legal puede surgir si un honeypot provoca activamente que alguien cometa un delito?",
        "retroalimentacion": "El entrapment (trampa legal) ocurre si el señuelo induce el crimen; los honeypots deben atraer ataques, no instigarlos."
    },

    {
        "categoria": "Honeypots",
        "palabra": "GLASTOPF",
        "enunciado": "¿Qué honeypot emula vulnerabilidades web para capturar ataques como SQL injection o XSS?",
        "retroalimentacion": "Glastopf simula un servidor web con fallos comunes para registrar ataques automatizados y manuales contra aplicaciones web."
    },

    {
        "categoria": "Honeypots",
        "palabra": "HIGH-INTERACTION",
        "enunciado": "¿Qué tipo de honeypot usa sistemas reales con monitoreo intensivo, siendo más riesgoso pero más detallado?",
        "retroalimentacion": "Los honeypots high-interaction dan libertad total al atacante en sistemas reales, revelando TTPs muy detalladas a costa de mayor riesgo."
    },

    {
        "categoria": "Honeypots",
        "palabra": "INTELIGENCIA",
        "enunciado": "¿Cuál es el propósito principal de los honeypots además de detectar intrusos y estudiar sus técnicas?",
        "retroalimentacion": "Los honeypots recolectan inteligencia sobre nuevas técnicas de ataque, permitiendo fortalecer defensas antes de que impacten sistemas reales."
    },

    {
        "categoria": "Malware",
        "palabra": "MALWARE",
        "enunciado": "Software malicioso que daña sistemas",
        "retroalimentacion": "El malware es un término general que engloba cualquier programa diseñado para infiltrarse en un sistema sin autorización y causar daño."
    },

    {
        "categoria": "Malware",
        "palabra": "RANSOMWARE",
        "enunciado": "Un programa bloquea todos tus archivos y te pide dinero para recuperarlos ¿cómo se llama este ataque?",
        "retroalimentacion": "Este tipo de malware cifra la información del usuario y exige un pago para devolver el acceso."
    },

    {
        "categoria": "Malware",
        "palabra": "SPYWARE",
        "enunciado": "Hay un programa oculto que observa todo lo que haces en tu computador sin que lo sepas ¿qué es?",
        "retroalimentacion": "El spyware recopila información personal de forma silenciosa, como contraseñas o hábitos de navegación."
    },

    {
        "categoria": "Malware",
        "palabra": "GUSANO",
        "enunciado": "Un software se copia solo y se propaga por toda la red sin que nadie lo ejecute ¿qué tipo es?",
        "retroalimentacion": "Los gusanos son peligrosos porque no necesitan intervención del usuario para expandirse rápidamente."
    },

    {
        "categoria": "Malware",
        "palabra": "VIRUS",
        "enunciado": "Un archivo aparentemente normal infecta otros programas cuando lo abres ¿qué tipo de amenaza es?",
        "retroalimentacion": "Los virus necesitan un archivo anfitrión para activarse y pueden dañar o modificar información del sistema."
    },

    {
        "categoria": "Malware",
        "palabra": "ADWARE",
        "enunciado": "Aparecen anuncios molestos en tu pantalla todo el tiempo sin que los hayas pedido ¿qué tipo de software es?",
        "retroalimentacion": "El adware muestra publicidad no deseada y puede afectar el rendimiento del equipo o redirigir a sitios peligrosos."
    },

    {
        "categoria": "Malware",
        "palabra": "INTEGRACIÓN",
        "enunciado": "Un programa entra a tu computadora sin permiso aprovechando una falla de seguridad ¿qué está ocurriendo?",
        "retroalimentacion": "La infiltración ocurre cuando el malware accede al sistema sin autorización, generalmente explotando vulnerabilidades."
    },

    {
        "categoria": "Malware",
        "palabra": "ROBAR",
        "enunciado": "Un ataque obtiene tu información personal como contraseñas o datos bancarios ¿qué acción está realizando?",
        "retroalimentacion": "El robo de datos es uno de los principales objetivos del malware, ya que permite fraudes o suplantación de identidad."
    },

    {
        "categoria": "Malware",
        "palabra": "CIFRADO",
        "enunciado": "Tus archivos siguen ahí, pero no puedes abrirlos porque están bloqueados con una clave ¿qué proceso ocurrió?",
        "retroalimentacion": "El cifrado es usado por el malware, especialmente ransomware, para impedir el acceso a la información sin una clave."
    },

    {
        "categoria": "Malware",
        "palabra": "CONTROLAR",
        "enunciado": "Alguien puede manejar tu computadora a distancia sin que te des cuenta ¿qué está haciendo?",
        "retroalimentacion": "Algunos malware permiten el control remoto del sistema, lo que representa un gran riesgo para la seguridad del usuario."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "DOXING",
        "enunciado": "Publican tu dirección y número de teléfono en internet sin tu permiso¿qué tipo de acción es?",
        "retroalimentacion": "El doxing consiste en exponer información privada de una persona sin su consentimiento, poniendo en riesgo su seguridad."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "RECOPILAR",
        "enunciado": "Alguien investiga tus redes sociales para encontrar datos personales y hacerlos públicos ¿qué está haciendo?",
        "retroalimentacion": "Antes de publicar información, los atacantes suelen recopilar datos de distintas fuentes disponibles en línea."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "INTIMIDAR",
        "enunciado": "Comparten tu nombre real y lugar de trabajo en foros para dañarte ¿cuál es el objetivo de esta acción?",
        "retroalimentacion": "El doxing muchas veces busca intimidar o acosar a la víctima generando miedo o presión social."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "INGENIERÍA SOCIAL",
        "enunciado": "Obtienen tu información mediante engaños para luego publicarla ¿qué técnica están using?",
        "retroalimentacion": "La ingeniería social consiste en manipular a las personas para obtener información confidencial."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "REPUTACION",
        "enunciado": "Exponen tus datos personales para afectar tu imagen pública ¿qué tipo de daño buscan causar?",
        "retroalimentacion": "Uno de los principales objetivos del doxing es perjudicar la reputación de una persona."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "FILTRACIONES",
        "enunciado": "Un atacante usa información filtrada de una base de datos para identificarte ¿de dónde obtuvo esos datos?",
        "retroalimentacion": "Las filtraciones de datos son una fuente común para realizar doxing, ya que contienen información privada de muchas personas."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "ACOSO",
        "enunciado": "Publican tu correo electrónico y comienzas a recibir mensajes ofensivos ¿qué tipo de situación estás enfrentando?",
        "retroalimentacion": "El doxing suele derivar en acoso digital, donde la víctima recibe ataques constantes."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "DAÑO",
        "enunciado": "Publican información privada con la intención de hacerte sentir inseguro o amenazado ¿qué buscan provocar?",
        "retroalimentacion": "El objetivo final del doxing es causar daño emocional, social o incluso físico a la víctima."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "REDES SOCIALES",
        "enunciado": "Buscan tu información personal en Facebook, Instagram o Twitter ¿qué tipo de fuente están usando?",
        "retroalimentacion": "Las redes sociales son una de las principales fuentes de información para realizar doxing si no se configuran correctamente."
    },

    {
        "categoria": "Doxing digital",
        "palabra": "DATOS PERSONALES",
        "enunciado": "Divulgan tu número de teléfono para que desconocidos te llamen ¿qué tipo de información están exponiendo?",
        "retroalimentacion": "El doxing implica la exposición de datos sensibles como teléfono, dirección o correo electrónico."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "HACKING FÍSICO",
        "enunciado": "Alguien conecta un USB desconocido a tu computadora y ejecuta acciones automáticamente ¿qué tipo de ataque es?",
        "retroalimentacion": "Este tipo de ataque requiere acceso directo al dispositivo, permitiendo ejecutar acciones sin necesidad de acceso remoto."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "RUBBER DUCKY",
        "enunciado": "Un dispositivo USB simula ser un teclado y ejecuta comandos sin que lo notes ¿cómo se llama esta técnica?",
        "retroalimentacion": "El USB Rubber Ducky actúa como un teclado automático que introduce comandos maliciosos en segundos."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "ACCESO FISICO",
        "enunciado": "Dejas tu computadora desbloqueada y alguien accede a tu información ¿qué vulnerabilidad existe?",
        "retroalimentacion": "Tener un equipo desbloqueado facilita que cualquier persona pueda manipularlo y robar información."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "SKIMMING",
        "enunciado": "Un delincuente copia la información de tu tarjeta en un cajero automático ¿qué técnica está using?",
        "retroalimentacion": "El skimming permite clonar tarjetas mediante dispositivos instalados en cajeros o datáfonos."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "ATAQUE FÍSICO",
        "enunciado": "Alguien manipula directamente el hardware de un equipo para obtener información ¿qué tipo de ataque es?",
        "retroalimentacion": "Estos ataques se realizan directamente sobre el dispositivo, evitando muchas barreras de seguridad digitales."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "PRESENCIAL",
        "enunciado": "Un atacante accede a tu computadora sin usar internet, solo estando presente ¿qué característica tiene este ataque?",
        "retroalimentacion": "El hacking físico requiere la presencia del atacante, lo que lo hace diferente de los ataques remotos."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "INTRUSION",
        "enunciado": "Se conectan dispositivos externos sin autorización para extraer datos ¿qué acción están realizando?",
        "retroalimentacion": "La intrusión física permite acceder a sistemas y robar información directamente desde el equipo."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "DESCUIDO",
        "enunciado": "Un ataque evita contraseñas porque el equipo ya estaba desbloqueado ¿qué están aprovechando?",
        "retroalimentacion": "Muchos ataques dependen de errores humanos como dejar dispositivos sin bloquear."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "CLONACIÓN",
        "enunciado": "Se instala un dispositivo en un cajero para robar datos de tarjetas ¿qué amenaza representa?",
        "retroalimentacion": "La clonación permite duplicar tarjetas bancarias y realizar fraudes económicos."
    },

    {
        "categoria": "Hacking físico",
        "palabra": "HARDWARE",
        "enunciado": "El atacante evita las defensas digitales actuando directamente sobre el equipo ¿qué ventaja está aprovechando?",
        "retroalimentacion": "Al atacar el hardware, se pueden evadir muchas protecciones de red y software, aumentando el riesgo."
    },
    
    {
        "categoria": "Carding",
        "palabra": "Carding",
        "enunciado": "Alguien usa los datos de tu tarjeta sin tu permiso para hacer compras ¿qué tipo de fraude es?",
        "retroalimentacion": "El carding consiste en utilizar información de tarjetas de crédito o débito sin autorización para realizar transacciones."
    },

    {
        "categoria": "Carding",
        "palabra": "Verificación",
        "enunciado": "Se hacen compras pequeñas para comprobar si una tarjeta funciona ¿qué parte del proceso es?",
        "retroalimentacion": "Antes de usar una tarjeta robada, los delincuentes suelen probarla con pagos pequeños para evitar sospechas."
    },

    {
        "categoria": "Carding",
        "palabra": "Fraude",
        "enunciado": "Después de comprobar que la tarjeta funciona, realizan compras grandes ¿qué están haciendo?",
        "retroalimentacion": "Una vez validada la tarjeta, se utiliza para realizar compras no autorizadas o retirar dinero."
    },

    {
        "categoria": "Carding",
        "palabra": "Phishing",
        "enunciado": "Obtienen los datos de tu tarjeta mediante correos falsos ¿qué técnica están usando?",
        "retroalimentacion": "El phishing engaña a las personas para que entreguen información confidencial como números de tarjeta."
    },

    {
        "categoria": "Carding",
        "palabra": "Skimming",
        "enunciado": "Instalan dispositivos en cajeros para copiar información de tarjetas ¿cómo se llama esto?",
        "retroalimentacion": "El skimming permite clonar tarjetas capturando sus datos al momento de usarlas."
    },

    {
        "categoria": "Carding",
        "palabra": "Venta",
        "enunciado": "Venden los datos robados en internet a otros delincuentes ¿qué acción está realizando?",
        "retroalimentacion": "Los datos de tarjetas robadas pueden comercializarse en mercados ilegales."
    },

    {
        "categoria": "Carding",
        "palabra": "Fraudulento",
        "enunciado": "Utilizan la información robada para comprar productos en línea ¿qué tipo de uso es?",
        "retroalimentacion": "El uso fraudulento implica cualquier transacción hecha sin el consentimiento del titular de la tarjeta."
    },

    {
        "categoria": "Carding",
        "palabra": "Delito",
        "enunciado": "Una persona pierde dinero porque alguien más usó su tarjeta ¿qué tipo de delito es?",
        "retroalimentacion": "El carding es considerado un delito grave en la mayoría de países por el daño económico que causa."
    },

    {
        "categoria": "Carding",
        "palabra": "Compra",
        "enunciado": "Un atacante usa una tarjeta clonada en una tienda física para comprar producto ¿qué tipo de acción está realizando?",
        "retroalimentacion": "En el carding, una vez obtenidos o clonados los datos, los delincuentes pueden realizar compras tanto en línea como en tiendas físicas."
    },

    {
        "categoria": "Carding",
        "palabra": "Prueba",
        "enunciado": "Un atacante introduce números de tarjetas en páginas de compra hasta encontrar una que funcione ¿qué está haciendo?",
        "retroalimentacion": "En el carding, los delincuentes prueban múltiples combinaciones de tarjetas hasta encontrar una válida."
    },

    {
        "categoria": "Troyano",
        "palabra": "Troyano",
        "enunciado": "Descargas un programa que parece un juego, pero en realidad oculta código malicioso ¿qué tipo de malware es?",
        "retroalimentacion": "Los troyanos engañan al usuario haciéndose pasar por programas legítimos para lograr que sean instalados."
    },

    {
        "categoria": "Troyano",
        "palabra": "Puerta trasera",
        "enunciado": "Un malware permite el acceso oculto a tu computador desde otro lugar ¿qué está creando?",
        "retroalimentacion": "Los troyanos abren accesos secretos que permiten a los atacantes entrar al sistema sin ser detectados."
    },

    {
        "categoria": "Troyano",
        "palabra": "Keylogging",
        "enunciado": "Un programa malicioso registra todo lo que escribes en el teclado ¿qué función cumple?",
        "retroalimentacion": "Esta función permite capturar contraseñas y datos sensibles sin que el usuario lo note."
    },

    {
        "categoria": "Troyano",
        "palabra": "RAT",
        "enunciado": "Un atacante controla tu computadora desde otro país gracias a un software oculto ¿qué tipo de herramienta está usando?",
        "retroalimentacion": "Un RAT (Remote Access Trojan) permite el control remoto total del equipo infectado."
    },

    {
        "categoria": "Troyano",
        "palabra": "Descargar",
        "enunciado": "Un archivo aparentemente normal instala otros virus en tu equipo ¿qué está haciendo el troyano?",
        "retroalimentacion": "Los troyanos pueden actuar como puerta de entrada para instalar más malware en el sistema."
    },

    {
        "categoria": "Troyano",
        "palabra": "Adjunto",
        "enunciado": "Recibes un archivo en tu correo y al abrirlo se instala un programa malicioso ¿qué medio de distribución es?",
        "retroalimentacion": "Los archivos adjuntos son una forma muy común de propagar troyanos mediante engaños."
    },

    {
        "categoria": "Troyano",
        "palabra": "Pirata",
        "enunciado": "Descargas software pirata y sin saberlo instalas malware ¿qué tipo de descarga realizaste?",
        "retroalimentacion": "Muchos troyanos se ocultan en programas ilegales o cracks para engañar a los usuarios."
    },

    {
        "categoria": "Troyano",
        "palabra": "No replica",
        "enunciado": "Este tipo de malware no se propaga por sí solo como un gusano ¿qué característica tiene?",
        "retroalimentacion": "Los troyanos dependen del engaño al usuario para instalarse, no se reproducen automáticamente."
    },

    {
        "categoria": "Troyano",
        "palabra": "Disfrazar",
        "enunciado": "Un programa parece confiable, pero en realidad oculta funciones peligrosas ¿qué está haciendo?",
        "retroalimentacion": "El disfraz es la estrategia principal del troyano para pasar desapercibido."
    },

    {
        "categoria": "Troyano",
        "palabra": "Remoto",
        "enunciado": "Instalas una aplicación falsa que permite a otros entrar a tu sistema sin permiso ¿qué tipo de acceso permite?",
        "retroalimentacion": "Muchos troyanos permiten acceso remoto, lo que compromete totalmente la seguridad del equipo."
    },

    {
        "categoria": "Sniffing",
        "palabra": "Sniffing",
        "enunciado": "Alguien intercepta los datos que viajan por una red sin que lo notes ¿qué tipo de técnica es?",
        "retroalimentacion": "El sniffing consiste en capturar y analizar el tráfico de red, lo que puede exponer información sensible si no está protegida."
    },

    {
        "categoria": "Sniffing",
        "palabra": "Pasivo",
        "enunciado": "Un atacante solo observa el tráfico de red sin alterarlo ¿qué tipo de sniffing es?",
        "retroalimentacion": "El sniffing pasivo se limita a escuchar los datos que circulan por la red sin modificarlos."
    },

    {
        "categoria": "Sniffing",
        "palabra": "Activo",
        "enunciado": "Un atacante intercepta y además modifica la información que viaja en la red ¿qué tipo es?",
        "retroalimentacion": "El sniffing activo no solo captura datos, sino que también puede alterarlos o redirigirlos."
    },

    {
        "categoria": "Sniffing",
        "palabra": "Wireshark",
        "enunciado": "Usas una herramienta para analizar paquetes de red de forma legal ¿cómo se llama una de las más conocidas?",
        "retroalimentacion": "Wireshark es una herramienta legítima utilizada para analizar tráfico de red, aunque también puede ser usada con fines maliciosos."
    },

    {
        "categoria": "Sniffing",
        "palabra": "tcpdump",
        "enunciado": "Otra herramienta que permite capturar tráfico desde la terminal ¿cuál es?",
        "retroalimentacion": "tcpdump es una herramienta muy utilizada para monitorear y analizar paquetes en redes."
    },

    {
        "categoria": "Sniffing",
        "palabra": "WiFi pública",
        "enunciado": "Te conectas a una red pública sin protección y alguien puede ver tus datos ¿qué tipo de red es?",
        "retroalimentacion": "Las redes abiertas son vulnerables al sniffing, ya que muchas veces no cifran la información."
    },

    {
        "categoria": "Sniffing",
        "palabra": "Cifrado",
        "enunciado": "Tus datos viajan sin protección y pueden ser leídos fácilmente ¿qué les falta?",
        "retroalimentacion": "El cifrado protege la información para que no pueda ser entendida aunque sea interceptada."
    },

    {
        "categoria": "Sniffing",
        "palabra": "HTTP",
        "enunciado": "Navegas en una página que no protege la información que envías ¿qué protocolo es?",
        "retroalimentacion": "HTTP no cifra los datos, por lo que es vulnerable a ataques de sniffing."
    },

    {
        "categoria": "Sniffing",
        "palabra": "VPN",
        "enunciado": "Quieres proteger tu conexión para que nadie intercepte tus datos ¿qué deberías usar?",
        "retroalimentacion": "Una VPN cifra el tráfico de red, dificultando que terceros puedan interceptar información."
    },

    {
        "categoria": "Sniffing",
        "palabra": "HTTPS",
        "enunciado": "Usas una conexión segura que cifra la información entre el navegador y el servidor ¿qué protocolo es?",
        "retroalimentacion": "HTTPS protege los datos mediante cifrado, reduciendo el riesgo de ser interceptados."
    },

    {
        "categoria": "Smishing",
        "palabra": "Smishing",
        "enunciado": "Recibes un mensaje de texto que parece de tu banco con un enlace sospechoso ¿qué tipo de ataque es?",
        "retroalimentacion": "El smishing es una forma de phishing que se realiza a través de SMS para engañar a las víctimas."
    },

    {
        "categoria": "Smishing",
        "palabra": "Robar",
        "enunciado": "Un mensaje te pide que ingreses tus datos en un enlace que llegó por SMS ¿qué intentan hacer?",
        "retroalimentacion": "El objetivo principal del smishing es robar información confidencial como contraseñas o datos bancarios."
    },

    {
        "categoria": "Smishing",
        "palabra": "Urgencia",
        "enunciado": "El mensaje dice que debes actuar de inmediato o perderás tu cuenta ¿qué técnica están usando?",
        "retroalimentacion": "La urgencia es una estrategia común para presionar al usuario y hacer que actúe sin pensar."
    },

    {
        "categoria": "Smishing",
        "palabra": "Enlace",
        "enunciado": "Recibes un SMS con un enlace acortado que no muestra el sitio real ¿qué señal de alerta es?",
        "retroalimentacion": "Los enlaces acortados pueden ocultar páginas maliciosas utilizadas para engañar al usuario."
    },

    {
        "categoria": "Smishing",
        "palabra": "Falso",
        "enunciado": "El mensaje proviene de un número desconocido que dice ser una entidad oficial ¿qué debes sospechar?",
        "retroalimentacion": "Muchas veces los atacantes se hacen pasar por empresas legítimas para ganar confianza."
    },

    {
        "categoria": "Smishing",
        "palabra": "Credenciales",
        "enunciado": "Ingresas tus datos en una página falsa enviada por SMS ¿qué tipo de información entregaste?",
        "retroalimentacion": "Las credenciales como usuario y contraseña son uno de los principales objetivos del smishing."
    },

    {
        "categoria": "Smishing",
        "palabra": "Malware",
        "enunciado": "Un mensaje instala un programa malicioso al hacer clic ¿qué podría estar ocurriendo?",
        "retroalimentacion": "Algunos ataques de smishing buscan infectar el dispositivo con software malicioso."
    },

    {
        "categoria": "Smishing",
        "palabra": "Suplantación",
        "enunciado": "Un SMS imita el diseño y lenguaje de una empresa real ¿qué técnica están aplicando?",
        "retroalimentacion": "La suplantación de identidad permite que el mensaje parezca legítimo y confiable."
    },

    {
        "categoria": "Smishing",
        "palabra": "Ignorar",
        "enunciado": "Recibes un mensaje que te pide verificar tu cuenta en un enlace que deberías hacer?",
        "retroalimentacion": "Ignorar mensajes sospechosos es una de las mejores formas de evitar caer en este tipo de ataques."
    },

    {
        "categoria": "Smishing",
        "palabra": "Verificar",
        "enunciado": "Quieres protegerte de este tipo de mensajes fraudulentos ¿qué acción es recomendable?",
        "retroalimentacion": "Siempre es mejor verificar directamente con la entidad oficial antes de hacer clic en enlaces o compartir información."
    }
];