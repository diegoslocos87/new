const QUESTIONS = [
  {
    "question": "¿Cuál de las siguientes direcciones IP pertenece al rango de direcciones privadas de clase A?",
    "options": [
      "11.0.0.1",
      "10.100.50.25",
      "172.32.0.10",
      "192.0.2.1"
    ],
    "correct": 1
  },
  {
    "question": "¿Para qué se utiliza principalmente una máscara de subred en una red IP?",
    "options": [
      "Para asignar nombres a los dispositivos de la red",
      "Para identificar qué parte de la dirección IP corresponde a la red y cuál al host",
      "Para cifrar los datos que se transmiten en la red",
      "Para aumentar la velocidad de conexión entre dispositivos"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de las siguientes direcciones IP corresponde a una dirección pública?",
    "options": [
      "192.168.10.5",
      "10.1.1.1",
      "203.0.113.10",
      "172.16.5.4"
    ],
    "correct": 2
  },
  {
    "question": "¿A qué clase de dirección IP pertenece el rango 192.168.0.0 a 192.168.255.255?",
    "options": [
      "Clase D (Multicast)",
      "Clase B (Privada)",
      "Clase C (Privada)",
      "Clase E (Reservada para uso futuro)"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué componente permite a un equipo comunicarse con redes externas?",
    "options": [
      "DNS",
      "Máscara de subred",
      "Dirección IP",
      "Puerta de enlace predeterminada"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué indica el valor 255 en una máscara de subred?",
    "options": [
      "Que el octeto está vacío",
      "Que el octeto contiene solo ceros",
      "Que el octeto contiene solo unos",
      "Que el octeto tiene un valor aleatorio"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál de las siguientes direcciones IP es una dirección privada?",
    "options": [
      "8.8.8.8",
      "172.16.0.1",
      "192.0.2.1",
      "203.0.113.5"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función principal del protocolo DNS en una red?",
    "options": [
      "Asignar direcciones IP dinámicamente a los dispositivos",
      "Traducir nombres de dominio en direcciones IP",
      "Controlar el acceso físico a la red Establecer rutas óptimas entre redes"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué organización distribuye bloques de direcciones IP a nivel global?",
    "options": [
      "ISP",
      "DNS",
      "IANA",
      "DHCP"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la característica principal de una red convergente?",
    "options": [
      "Es una red diseñada exclusivamente para la transmisión de datos.",
      "Es una red que integra servicios de voz, datos y video en una sola infraestructura.",
      "Es una red que utiliza únicamente tecnología de fibra óptica.",
      "Es una red que opera sin conexión a Internet."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de las siguientes tecnologías permite administrar redes de manera centralizada y programable?",
    "options": [
      "VoIP -- Transmisión de voz sobre IP",
      "DHCP -- Protocolo de configuración dinámica de host",
      "SDN -- Redes definidas por software",
      "DNS -- Sistema de nombres de dominio"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál de las siguientes direcciones IP pertenece al rango de direcciones privadas de clase B?",
    "options": [
      "172.15.10.5",
      "172.20.8.1",
      "10.255.255.1",
      "192.168.100.100"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de los siguientes protocolos constituye la base fundamental para el funcionamiento de redes convergentes?",
    "options": [
      "IP -- Protocolo de Internet",
      "SMTP -- Protocolo simple de transferencia de correo",
      "HTTP -- Protocolo de transferencia de hipertexto",
      "FTP -- Protocolo de transferencia de archivos"
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál de las siguientes direcciones IP corresponde a una dirección pública de clase A?",
    "options": [
      "255.34.12.1",
      "10.1.1.1",
      "172.20.0.1",
      "192.168.0.10"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué organización administra direcciones IP en América Latina?",
    "options": [
      "ARIN",
      "RIPE NCC",
      "LACNIC",
      "APNIC"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la función principal de la puerta de enlace predeterminada en una red basada en el protocolo TCP/IP?",
    "options": [
      "Asignar direcciones IP a los dispositivos de la red",
      "Facilitar la comunicación entre dispositivos dentro de la misma subred",
      "Permitir el acceso y la comunicación con redes externas a la subred local",
      "Traducir direcciones IP en nombres de dominio"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué indica una máscara de subred 255.255.255.0?",
    "options": [
      "Que hay 16 bits para la red",
      "Que hay 24 bits para la red y 8 para el host",
      "Que todos los bits son para el host",
      "Que es una dirección pública"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dirección IP representa la dirección de red en una subred con IP 192.168.10.25 y máscara 255.255.255.0?",
    "options": [
      "192.168.10.0",
      "192.168.10.1",
      "192.168.10.255",
      "192.168.0.0"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué dirección IP representa la dirección de broadcast en la red 192.168.1.0/24?",
    "options": [
      "192.168.1.0",
      "192.168.1.1",
      "192.168.1.255",
      "192.168.0.255"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué parte de la dirección IP 10.0.0.25 pertenece al host si la máscara es 255.0.0.0?",
    "options": [
      "10",
      "0.0.25",
      "0.0.0.25",
      "25"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de las siguientes afirmaciones sobre direcciones IP privadas es correcta?",
    "options": [
      "Son únicas en todo Internet",
      "No pueden ser utilizadas en redes internas",
      "No requieren coordinación con IANA",
      "Solo se usan en redes inalámbricas"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué dirección IP pertenece al rango de clase C pública?",
    "options": [
      "192.168.1.1",
      "192.0.2.1",
      "10.0.0.1",
      "172.16.0.1"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo es vulnerable si no se protege en redes inalámbricas?",
    "options": [
      "SMTP",
      "DNS",
      "DHCP",
      "IP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué es un protocolo de red?",
    "options": [
      "Un tipo de hardware de red",
      "Un lenguaje de programación",
      "Un conjunto de normas para la comunicación entre dispositivos",
      "Un sistema operativo"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuáles son los tres elementos fundamentales para la comunicación en red?",
    "options": [
      "Usuario, servidor y cable",
      "Origen, destino y medio o canal",
      "Protocolo, router y switch",
      "IP, DNS y DHCP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función cumple el protocolo HTTP?",
    "options": [
      "Asignar direcciones IP",
      "Transferir documentos de hipertexto",
      "Enviar correos electrónicos",
      "Resolver direcciones MAC"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo convierte direcciones IP en nombres fáciles de recordar?",
    "options": [
      "SMTP",
      "DNS",
      "DHCP",
      "ARP"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la principal desventaja del protocolo DHCP?",
    "options": [
      "No permite asignación automática",
      "Es muy costoso",
      "Tiene poca seguridad en redes inalámbricas",
      "No funciona con direcciones MAC"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de asignación de IP requiere introducir la dirección MAC?",
    "options": [
      "Automática",
      "Dinámica",
      "Manual",
      "Estática"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo se encarga de enviar y recibir correos electrónicos?",
    "options": [
      "HTTP",
      "SMTP",
      "ARP",
      "IP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué hace el protocolo ARP?",
    "options": [
      "Envía correos",
      "Asigna IP automáticamente",
      "Resuelve direcciones MAC",
      "Segmenta paquetes"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo segmenta los datos en paquetes para su envío?",
    "options": [
      "SMTP",
      "DHCP",
      "IP",
      "DNS"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de transmisión se da entre un nodo y todos los nodos de la red?",
    "options": [
      "Unicast",
      "Multicast",
      "Broadcast",
      "Anycast"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de transmisión se da entre un nodo y un grupo específico?",
    "options": [
      "Unicast",
      "Multicast",
      "Broadcast",
      "Unibroadcast"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de transmisión se da entre dos nodos únicamente?",
    "options": [
      "Unicast",
      "Multicast",
      "Broadcast",
      "Anycast"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué lenguaje utiliza el protocolo HTTP?",
    "options": [
      "XML",
      "HTML",
      "CSS",
      "JSON"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ocurre cuando se segmenta un archivo?",
    "options": [
      "Se borra",
      "Se convierte en texto",
      "Se divide en partes más pequeñas",
      "Se encripta"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo permite que un dispositivo obtenga una IP automáticamente?",
    "options": [
      "DNS",
      "DHCP",
      "SMTP",
      "ARP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de asignación de IP tiene un tiempo limitado?",
    "options": [
      "Manual",
      "Dinámica",
      "Estática",
      "Permanente"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo no garantiza que los datos lleguen correctamente?",
    "options": [
      "SMTP",
      "DHCP",
      "IP",
      "DNS"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo es esencial para acceder a páginas web?",
    "options": [
      "SMTP",
      "HTTP",
      "ARP",
      "DHCP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se usa para descubrir direcciones físicas en la red local?",
    "options": [
      "DHCP",
      "DNS",
      "ARP",
      "SMTP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de transmisión se usa en una videollamada entre varias personas?",
    "options": [
      "Unicast",
      "Multicast",
      "Broadcast",
      "Anycast"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo facilita la administración de direcciones IP?",
    "options": [
      "SMTP",
      "DHCP",
      "HTTP",
      "ARP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo no proporciona mecanismos de verificación de datos?",
    "options": [
      "SMTP",
      "DHCP",
      "IP",
      "DNS"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo permite acceder a sitios web mediante nombres en lugar de IPs?",
    "options": [
      "SMTP",
      "DHCP",
      "DNS",
      "ARP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de transmisión permite enviar un mensaje a todos los dispositivos de la red?",
    "options": [
      "Unicast",
      "Multicast",
      "Broadcast",
      "Anycast"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una característica principal de la arquitectura Cisco Borderless Network?",
    "options": [
      "Solo permite conexión dentro de una red local",
      "Requiere dispositivos de una sola marca",
      "Permite conectividad segura desde cualquier lugar y dispositivo",
      "Solo funciona con redes inalámbricas"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico proporciona conectividad directa a los usuarios finales?",
    "options": [
      "Capa de núcleo",
      "Capa de distribución",
      "Capa de acceso",
      "Capa de servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de campus tiene mayor dependencia de la sede principal?",
    "options": [
      "Campus grande",
      "Campus mediano",
      "Campus pequeño",
      "Campus virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál de los siguientes es un principio de diseño de redes conmutadas sin fronteras?",
    "options": [
      "Redundancia",
      "Jerarquía",
      "Virtualización",
      "Compresión"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué capa del modelo de tres niveles se encarga del enrutamiento de alta velocidad?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de seguridad"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una ventaja del modelo de red jerárquico de tres capas?",
    "options": [
      "Reduce la necesidad de switches",
      "Mejora la latencia en la capa de acceso",
      "Facilita la escalabilidad y el mantenimiento",
      "Elimina la necesidad de routers"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de switch permite agregar módulos para aumentar la cantidad de puertos?",
    "options": [
      "Switch fijo",
      "Switch apilable",
      "Switch modular",
      "Switch inalámbrico"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico aplica políticas de seguridad y enrutamiento entre VLANs?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de servicios"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una característica de la conmutación de circuitos?",
    "options": [
      "Divide los datos en paquetes",
      "Usa rutas variables para cada paquete",
      "Establece una ruta fija antes de la comunicación",
      "Es más eficiente para tráfico de datos intermitente"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de red conecta múltiples campus de una organización?",
    "options": [
      "LAN",
      "WLAN",
      "WAN",
      "PAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de switch se comporta como uno solo al conectarse en pila?",
    "options": [
      "Switch modular",
      "Switch fijo",
      "Switch apilable",
      "Switch virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico no implementa políticas, solo redirecciona tráfico?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tecnología permite compartir alimentación eléctrica entre switches apilables Cisco?",
    "options": [
      "StackPower",
      "PowerLink",
      "EnergyShare",
      "PowerBridge"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de campus tiene un centro de datos robusto y múltiples servicios?",
    "options": [
      "Campus pequeño",
      "Campus mediano",
      "Campus grande",
      "Campus virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de conmutación divide los datos en paquetes que pueden tomar rutas distintas?",
    "options": [
      "Conmutación de circuitos",
      "Conmutación de paquetes",
      "Conmutación híbrida",
      "Conmutación de línea"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué capa del modelo jerárquico actúa como frontera entre acceso y núcleo?",
    "options": [
      "Capa de servicios",
      "Capa de distribución",
      "Capa de acceso",
      "Capa de seguridad"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una ventaja de la conmutación de paquetes frente a la de circuitos?",
    "options": [
      "Menor latencia",
      "Uso exclusivo del canal",
      "Mayor eficiencia en el uso de la red",
      "Requiere establecer una conexión previa"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de switch es ideal cuando se necesita alta disponibilidad sin usar un switch modular?",
    "options": [
      "Switch fijo",
      "Switch apilable",
      "Switch inalámbrico",
      "Switch virtual"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función cumple el firewall en el perímetro del campus grande?",
    "options": [
      "Aumentar la velocidad de red",
      "Controlar el acceso a Internet y proteger la red",
      "Conectar dispositivos inalámbricos",
      "Administrar VLANs"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué capa del modelo jerárquico se encuentra en cada aula o laboratorio de una universidad?",
    "options": [
      "Núcleo",
      "Distribución",
      "Acceso",
      "Seguridad"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de red se utiliza para llamadas telefónicas tradicionales?",
    "options": [
      "VPN",
      "PSTN",
      "MPLS",
      "LAN"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica distingue a los switches de configuración fija?",
    "options": [
      "Permiten agregar tarjetas de línea",
      "No se pueden expandir más allá de su configuración original",
      "Se pueden apilar",
      "Tienen alimentación redundante"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué capa proporciona servicios diferenciados a distintas clases de aplicaciones?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de servicios"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué diseño se recomienda para campus pequeños con pocos usuarios?",
    "options": [
      "Modelo de tres capas",
      "Red de núcleo contraído",
      "Red de anillo",
      "Red de malla"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función cumple la red WAN en una arquitectura multisede?",
    "options": [
      "Proporciona acceso a Internet",
      "Conecta dispositivos dentro de un edificio",
      "Interconecta los diferentes campus",
      "Administra las VLANs"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de conmutación requiere que cada paquete lleve toda la información de direccionamiento?",
    "options": [
      "Conmutación de circuitos",
      "Conmutación de paquetes orientada a la conexión",
      "Conmutación de datagramas",
      "Conmutación virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico proporciona baja latencia y alta disponibilidad?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de switch permite compartir energía entre dispositivos conectados en pila?",
    "options": [
      "Switch modular",
      "Switch fijo",
      "Switch apilable con StackPower",
      "Switch inalámbrico"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de campus podría ser una oficina administrativa municipal?",
    "options": [
      "Campus grande",
      "Campus mediano",
      "Campus pequeño",
      "Campus virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico se encarga de aplicar listas de control de acceso (ACLs)?",
    "options": [
      "Capa de núcleo",
      "Capa de acceso",
      "Capa de distribución",
      "Capa de servicios"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red se basa en una topología de estrella extendida?",
    "options": [
      "Red de campus de tres niveles",
      "Red de anillo",
      "Red de malla",
      "Red punto a punto"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de conmutación es más eficiente para tráfico intermitente como el acceso web?",
    "options": [
      "Conmutación de circuitos",
      "Conmutación de paquetes",
      "Conmutación híbrida",
      "Conmutación de línea"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué capa del modelo jerárquico agrega múltiples switches de acceso?",
    "options": [
      "Capa de núcleo",
      "Capa de distribución",
      "Capa de acceso",
      "Capa de servicios"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de switch no permite agregar más puertos ni módulos?",
    "options": [
      "Switch modular",
      "Switch apilable",
      "Switch fijo",
      "Switch virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico se puede omitir en redes pequeñas?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de conmutación establece una ruta lógica temporal antes de enviar los paquetes?",
    "options": [
      "Conmutación de datagramas",
      "Conmutación de circuitos",
      "Conmutación de paquetes sin conexión",
      "Conmutación de circuitos virtuales"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué capa del modelo jerárquico no aplica políticas, solo redirecciona tráfico eficientemente?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de switch es más adecuado para entornos donde se requiere expansión futura?",
    "options": [
      "Switch fijo",
      "Switch modular",
      "Switch inalámbrico",
      "Switch virtual"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de campus podría ser una facultad universitaria en otra ciudad?",
    "options": [
      "Campus grande",
      "Campus mediano",
      "Campus pequeño",
      "Campus virtual"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué tipo de red permite el acceso a servicios como correo en la nube y videoconferencias?",
    "options": [
      "PSTN",
      "LAN",
      "Internet",
      "VPN"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico se encarga de separar redes de estudiantes y administración?",
    "options": [
      "Capa de acceso",
      "Capa de distribución",
      "Capa de núcleo",
      "Capa de servicios"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de red se basa en switches que operan como un solo dispositivo lógico?",
    "options": [
      "Red modular",
      "Red apilada",
      "Red virtual",
      "Red troncal"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de conmutación es más propensa a sufrir latencia y variabilidad de retraso?",
    "options": [
      "Conmutación de circuitos",
      "Conmutación de paquetes",
      "Conmutación híbrida",
      "Conmutación de línea"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué capa del modelo jerárquico representa el perímetro de la red?",
    "options": [
      "Capa de núcleo",
      "Capa de distribución",
      "Capa de acceso",
      "Capa de servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de switch es ideal para redes pequeñas con presupuesto limitado y sin necesidad de expansión?",
    "options": [
      "Switch modular",
      "Switch apilable",
      "Switch fijo",
      "Switch virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué comando se usa para cambiar el nombre del switch?",
    "options": [
      "switch(config)#name switch1",
      "switch(config)#hostname eclassvirtual",
      "switch(config)#set name eclassvirtual",
      "switch(config)#switchname eclassvirtual"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el comando para establecer una contraseña secreta en modo privilegiado?",
    "options": [
      "enable password cisco",
      "enable login cisco",
      "enable secret cisco",
      "set enable cisco"
    ],
    "correct": 2
  },
  {
    "question": "¿Cómo se configura un usuario local con privilegios 15?",
    "options": [
      "username admin password cisco",
      "username cisco privilege 15 secret cisco",
      "user cisco level 15 password cisco",
      "set user cisco admin"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando muestra un mensaje de advertencia al ingresar al switch?",
    "options": [
      "banner login",
      "banner motd #uteg#",
      "motd banner",
      "set banner"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando configura la puerta de enlace predeterminada?",
    "options": [
      "Ip route 0.0.0.0 0.0.0.0 192.168.1.254",
      "ip default-gateway 192.168.1.254",
      "gateway ip 192.168.1.254",
      "set gateway 192.168.1.254"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando habilita un puerto como trunk?",
    "options": [
      "switchport mode trunk",
      "switchport trunk enable",
      "trunk on",
      "interface trunk"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando limita las VLANs permitidas en un enlace trunk?",
    "options": [
      "switchport trunk allowed vlan 10,11",
      "trunk vlan 10,11",
      "vlan trunk allow 10,11",
      "allow vlan 10,11"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando guarda la configuración actual en la NVRAM?",
    "options": [
      "write memory",
      "copy running-config startup-config",
      "save config",
      "store config"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando configura el dúplex de un puerto?",
    "options": [
      "duplex full",
      "set duplex full",
      "interface duplex full",
      "duplex enable"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando configura la velocidad de un puerto?",
    "options": [
      "speed 100",
      "set speed 100",
      "interface speed 100",
      "speed full"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando habilita auto-MDIX?",
    "options": [
      "mdix auto",
      "auto mdix",
      "enable mdix",
      "mdix enable"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué condición debe cumplirse para que auto-MDIX funcione correctamente?",
    "options": [
      "Dúplex y velocidad en auto",
      "VLAN configurada",
      "Trunk habilitado",
      "IP asignada"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra un resumen del estado de las interfaces?",
    "options": [
      "show ip interface brief",
      "show interfaces",
      "show status",
      "show ports"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando verifica si auto-MDIX está habilitado?",
    "options": [
      "show controllers ethernet-controller [interfaz] phy",
      "show mdix",
      "show interface mdix",
      "show auto-mdix"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra detalles completos de una interfaz?",
    "options": [
      "show interfaces",
      "show ip interface brief",
      "show interface status",
      "show ports"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra la configuración actual de una interfaz específica?",
    "options": [
      "show running-config interface [interfaz]",
      "show interface config",
      "show config interface",
      "show interface running"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra las VLAN configuradas y sus puertos?",
    "options": [
      "show vlan brief",
      "show vlan",
      "show vlan config",
      "show vlan status"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra la tabla de direcciones MAC?",
    "options": [
      "show mac address-table",
      "show arp",
      "show mac",
      "show address-table"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra los dispositivos vecinos conectados?",
    "options": [
      "show cdp neighbors",
      "show neighbors",
      "show lldp",
      "show devices"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra la configuración en ejecución?",
    "options": [
      "show running-config",
      "show config",
      "show current-config",
      "show startup-config"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra la configuración guardada en NVRAM?",
    "options": [
      "show startup-config",
      "show saved-config",
      "show nvram",
      "show config"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra los registros del sistema?",
    "options": [
      "show logging",
      "show logs",
      "show system-log",
      "show syslog"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando verifica la seguridad de puertos?",
    "options": [
      "show port-security interface [interfaz]",
      "show security",
      "show interface security",
      "show port secure"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra los protocolos de enrutamiento activos?",
    "options": [
      "show ip protocols",
      "show protocols",
      "show routing",
      "show ip route"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué es una VLAN?",
    "options": [
      "Una red física separada",
      "Un grupo de dispositivos conectados por Wi-Fi",
      "Una red lógica dentro de una LAN",
      "Un tipo de cableado"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué función cumple una VLAN en una red?",
    "options": [
      "Aumenta el tamaño del dominio de difusión",
      "Reduce el tráfico de red innecesario",
      "Elimina la necesidad de switches",
      "Mejora la velocidad del cableado"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dispositivo permite la comunicación entre VLANs?",
    "options": [
      "Switch de capa 2",
      "Hub",
      "Router o switch de capa 3",
      "Repetidor"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de tráfico se transmite dentro de una VLAN?",
    "options": [
      "Solo tráfico de voz",
      "Solo tráfico de administración",
      "Tráfico de unidifusión, difusión y multidifusión",
      "Solo tráfico etiquetado"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué sucede si un dispositivo envía una difusión en una VLAN?",
    "options": [
      "Todos los dispositivos de la red la reciben",
      "Solo los dispositivos de esa VLAN la reciben",
      "Solo el router la recibe",
      "Se bloquea automáticamente"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es un beneficio clave de las VLAN?",
    "options": [
      "Aumentan el uso de ancho de banda",
      "Permiten segmentar la red por funciones",
      "Requieren más hardware",
      "Eliminar la necesidad de seguridad"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué VLAN se asigna por defecto a todos los puertos de un switch Cisco?",
    "options": [
      "VLAN 0",
      "VLAN 10",
      "VLAN 1",
      "VLAN 100"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué característica tiene la VLAN 1?",
    "options": [
      "Se puede eliminar",
      "No se puede renombrar ni eliminar",
      "No se usa para tráfico de control",
      "Es la VLAN de voz"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es una VLAN nativa?",
    "options": [
      "Una VLAN para tráfico de voz",
      "Una VLAN para tráfico etiquetado",
      "Una VLAN para tráfico sin etiquetar en un trunk",
      "Una VLAN de administración"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué se recomienda hacer con la VLAN nativa por seguridad?",
    "options": [
      "Usar VLAN 1",
      "Eliminarla",
      "Asignar una VLAN no utilizada",
      "Compartirla con la VLAN de datos"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué es una VLAN de datos?",
    "options": [
      "Transporta tráfico de voz",
      "Transporta tráfico de administración",
      "Transporta tráfico generado por usuarios",
      "Transporta tráfico sin etiquetar"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué es una VLAN de administración?",
    "options": [
      "VLAN para tráfico de voz",
      "VLAN para acceso remoto al switch",
      "VLAN para trunking",
      "VLAN para tráfico sin etiquetar"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se usa para etiquetar tramas en enlaces trunk?",
    "options": [
      "STP",
      "CDP",
      "802.1Q",
      "RIP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de VLAN se recomienda evitar como VLAN de administración?",
    "options": [
      "VLAN 10",
      "VLAN 100",
      "VLAN 1",
      "VLAN 99"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué comando se usa para ver las VLAN activas en un switch?",
    "options": [
      "show vlan",
      "show vlan brief",
      "show vlan active",
      "show vlan status"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de VLAN se usa para tráfico de voz?",
    "options": [
      "VLAN de datos",
      "VLAN nativa",
      "VLAN de voz",
      "VLAN de administración"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué sucede si no se configura una VLAN nativa en un trunk?",
    "options": [
      "El tráfico se bloquea",
      "Se usa VLAN 1 por defecto",
      "Se asigna a VLAN 10",
      "No se permite tráfico"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando permite ver la tabla ARP?",
    "options": [
      "show arp",
      "show mac",
      "show ip arp",
      "show address"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra la tabla de enrutamiento?",
    "options": [
      "show ip protocols",
      "show ip route",
      "show route",
      "show routing"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando muestra la versión del sistema operativo del switch?",
    "options": [
      "show ios",
      "show version",
      "show system",
      "show os"
    ],
    "correct": 1
  },
  {
    "question": "En el diseño de una red empresarial, ¿qué factor determina la selección entre SD-WAN y WAN tradicional?",
    "options": [
      "Cantidad de cables instalados",
      "Nivel de centralización del control de tráfico y priorización de aplicaciones",
      "Número de impresoras conectadas",
      "Velocidad promedio de los switches"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de los siguientes elementos debe planificarse al crear subredes por departamentos?",
    "options": [
      "Cantidad de routers inalámbricos",
      "Políticas de acceso diferenciadas y broadcast limitado",
      "Un servidor físico independiente por VLAN",
      "Un dominio de red por usuario final"
    ],
    "correct": 1
  },
  {
    "question": "Cuando se implementa una arquitectura que asegura tolerancia a fallos, ¿qué característica es indispensable?",
    "options": [
      "Existencia de un único punto de acceso",
      "Rutas alternativas automáticas ante caída de enlaces",
      "Únicamente uso de switches L3",
      "Asignación estática de IP por usuario"
    ],
    "correct": 1
  },
  {
    "question": "En una red hospitalaria distribuida geográficamente, ¿qué solución permite garantizar acceso remoto seguro?",
    "options": [
      "NAT dinámico",
      "VPN corporativa con cifrado de extremo a extremo",
      "WLAN abierta con filtrado MAC",
      "VLAN pública segmentada"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el impacto técnico de un fallo en el nodo central de una topología en estrella?",
    "options": [
      "La red continúa operando en modo redundante",
      "Solo se afecta el dispositivo directamente conectado",
      "Toda la red queda inoperativa",
      "Los dispositivos negocian una ruta alternativa automática"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué criterio justifica técnicamente el uso de topología en malla para redes industriales?",
    "options": [
      "Bajo costo de instalación",
      "Solo requiere un switch central",
      "Altísima disponibilidad y rutas múltiples",
      "Se puede operar sin direccionamiento IP"
    ],
    "correct": 2
  },
  {
    "question": "En el proceso de planificación IP, ¿qué direcciones deben considerarse reservadas?",
    "options": [
      "Rango automático DHCP para clientes móviles",
      "Rango inferior para servidores y dispositivos críticos",
      "Rango para redes experimentales",
      "Todas deben asignarse dinámicamente"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja real ofrece una SD-WAN frente a una WAN MPLS tradicional?",
    "options": [
      "Cifrado nativo en capa física",
      "Balanceo automatizado de enlaces y priorización de tráfico",
      "Ancho de banda ilimitado",
      "No requiere routers"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué beneficio administrativo proporciona documentar un plan de direccionamiento IP?",
    "options": [
      "Reduce el consumo eléctrico",
      "Evita duplicidad de rangos y facilita auditoría",
      "Sustituye completamente configuraciones manuales",
      "Elimina la necesidad de DHCP"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuándo es imprescindible segmentar una red en VLAN?",
    "options": [
      "Cuando hay más de 10 PCs",
      "Cuando varias áreas operan con datos sensibles y procesos distintos",
      "Cuando se utiliza Wi-Fi",
      "Cuando solo se administran impresoras"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo sería más crítico en una arquitectura tolerante a fallos?",
    "options": [
      "Telnet",
      "Rutas estáticas simples",
      "Protocolos dinámicos de enrutamiento",
      "FTP"
    ],
    "correct": 2
  },
  {
    "question": "¿Por qué una MAN requiere enlaces redundantes?",
    "options": [
      "Para balancear usuarios residenciales",
      "Debido a la criticidad de servicios urbanos (hospitales, universidades, cámaras)",
      "Para crear redes más pequeñas",
      "Para evitar broadcast"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función técnica cumple un firewall dentro de una red segmentada?",
    "options": [
      "Acelera transmisión Wi-Fi",
      "Regula acceso entre dominios administrativos y segmentaciones",
      "Conecta físicamente dispositivos",
      "Aumenta ancho de banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué problema se origina si una red multipunto no gestiona bien el tráfico?",
    "options": [
      "Saturación de broadcast, aumento de latencia y congestión",
      "Reducción de seguridad física",
      "Eliminación automática de nodos",
      "Necesidad de VLAN adicionales"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué característica crítica distingue difusión (broadcast) del modelo punto a punto?",
    "options": [
      "El emisor recibe confirmación directa",
      "Un único flujo llega simultáneamente a múltiples receptores",
      "Cada canal es exclusivo",
      "Requiere doble autenticación"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué diseño jerárquico facilita escalabilidad sin degradar rendimiento?",
    "options": [
      "Red plana sin segmentación",
      "Infraestructura en capas",
      "Conexión directa entre todos los nodos",
      "LAN inalámbrica compartida"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de los siguientes elementos mejora mayormente calidad de servicio (QoS)?",
    "options": [
      "Priorización de tráfico en capa de aplicación",
      "Ampliación física de cableado",
      "Aumento del rango de IP",
      "Sustitución de servidores"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué riesgo crítico produce una VPN mal configurada?",
    "options": [
      "Pérdida de sincronización de VLAN",
      "Exposición de activos internos a accesos no autorizados",
      "Eliminación de DHCP",
      "Pérdida permanente de sesiones"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica debe poseer un diseño para minimizar interrupciones por mantenimiento?",
    "options": [
      "Red unificada sin capas",
      "Red con redundancia física y lógica",
      "Red inalámbrica única",
      "Configuración basada en IP fijas"
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué la segmentación reduce broadcast?",
    "options": [
      "Se filtra por NAT",
      "El dominio se limita al segmento lógico",
      "Se distribuye en routers externos",
      "Se encapsula en firewall"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja tiene usar VPN sobre acceso normal a internet?",
    "options": [
      "Acelera carga de páginas públicas",
      "Cifra identidad y datos del usuario",
      "Permite trabajar sin router",
      "Evita segmentaciones"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué elemento del diseño produce impacto directo en la gestión de ancho de banda?",
    "options": [
      "Topología de árbol correctamente jerarquizada",
      "Direcciones IP aleatorias",
      "Asignación manual de puertos",
      "Instalación de Wi-Fi sin SSID"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué ocurre si un CPD principal dentro de WAN falla sin backup activo?",
    "options": [
      "Los usuarios cambian automáticamente de proveedor",
      "Se pierde acceso a servicios críticos",
      "Los routers crean VLAN automática",
      "No pasa nada"
    ],
    "correct": 1
  },
  {
    "question": "¿En qué escenario una red inalámbrica no es recomendable?",
    "options": [
      "Ambientes críticos donde estabilidad y seguridad son prioridad",
      "Residencias unifamiliares",
      "Salas educativas de bajo tráfico",
      "Consultorios pequeños"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué factor es indispensable antes de pasar una red a producción?",
    "options": [
      "Captura de pantallas de configuración",
      "Auditoría previa y pruebas de funcionamiento",
      "Eliminación de VLAN",
      "Desactivación de firewall"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el primer paso en el diseño de una red eficiente?",
    "options": [
      "Selección de equipos",
      "Definición de requisitos",
      "Planificación de direcciones IP",
      "Implementación de seguridad"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué topología conecta todos los dispositivos a un nodo central?",
    "options": [
      "Malla",
      "Árbol",
      "Estrella",
      "Anillo"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una ventaja de la topología en malla?",
    "options": [
      "Bajo costo",
      "Fácil instalación",
      "Alta redundancia",
      "Menor cableado"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué topología es ideal para conectar una universidad por niveles jerárquicos?",
    "options": [
      "Estrella",
      "Árbol",
      "Malla",
      "Anillo"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una desventaja de la topología de anillo?",
    "options": [
      "Alta velocidad",
      "Fácil expansión",
      "Latencia elevada",
      "Reducción de tráfico"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una ventaja de dividir la red en subredes?",
    "options": [
      "Mayor latencia",
      "Menor seguridad",
      "Reducción de tráfico",
      "Mayor complejidad"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué subred se podría asignar al departamento de ventas?",
    "options": [
      "192.168.1.0/24",
      "192.168.2.0/24",
      "192.168.3.0/24",
      "192.168.4.0/24"
    ],
    "correct": 0
  },
  {
    "question": "¿Por qué se deben reservar direcciones IP para servidores?",
    "options": [
      "Para reducir el tráfico",
      "Para evitar conflictos",
      "Para aumentar la velocidad",
      "Para mejorar la seguridad"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología permite la conexión segura entre sedes?",
    "options": [
      "VLAN",
      "SD-WAN",
      "VPN",
      "Wi-Fi"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué elemento mejora la seguridad al limitar el acceso por roles?",
    "options": [
      "Switch",
      "Firewall",
      "Router",
      "Access Point"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica debe tener el hardware seleccionado para una red?",
    "options": [
      "Bajo costo",
      "Escalabilidad",
      "Diseño atractivo",
      "Consumo energético alto"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología permite segmentar la red por departamentos?",
    "options": [
      "VPN",
      "VLAN",
      "Firewall",
      "SD-WAN"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una ventaja de documentar el diseño de red?",
    "options": [
      "Aumenta el tráfico",
      "Mejora la estética",
      "Facilita la resolución de problemas",
      "Reduce la seguridad"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué dirección IP podría reservarse para impresoras?",
    "options": [
      "192.168.1.10",
      "192.168.1.50",
      "192.168.2.0",
      "192.168.3.100"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué ventaja ofrece la segmentación por subredes?",
    "options": [
      "Aumenta el broadcast",
      "Mejora la seguridad",
      "Reduce la escalabilidad",
      "Disminuye la redundancia"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología permite una red híbrida con alta disponibilidad?",
    "options": [
      "Wi-Fi",
      "SD-WAN",
      "Bluetooth",
      "Ethernet"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué elemento se usa para aplicar políticas de acceso por rol?",
    "options": [
      "Switch",
      "Access Point",
      "Firewall",
      "Hub"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de red se usa para conectar dispositivos móviles?",
    "options": [
      "LAN",
      "VPN",
      "Wi-Fi",
      "SD-WAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja tiene la redundancia en el diseño de red?",
    "options": [
      "Reduce la velocidad",
      "Aumenta el tiempo de inactividad",
      "Mejora la disponibilidad",
      "Disminuye la seguridad"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué paso se realiza antes de implementar la red en producción?",
    "options": [
      "Documentación",
      "Evaluación y ajuste",
      "Segmentación",
      "Reserva de IP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué topología es más adecuada para laboratorios de investigación?",
    "options": [
      "Estrella",
      "Malla",
      "Árbol",
      "Anillo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ocurre si falla el nodo central en una topología en estrella?",
    "options": [
      "La red se vuelve más rápida",
      "Se pierde la conexión de toda la red",
      "Se activa la redundancia",
      "Se mejora la seguridad"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué topología combina jerarquías y estrellas?",
    "options": [
      "Malla",
      "Árbol",
      "Anillo",
      "Estrella"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red se usa en sistemas que requieren transmisión ordenada?",
    "options": [
      "LAN",
      "MAN",
      "Anillo",
      "Wi-Fi"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja tiene la topología en estrella?",
    "options": [
      "Alta redundancia",
      "Fácil administración",
      "Bajo costo",
      "Menor velocidad"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué desventaja tiene la topología en malla?",
    "options": [
      "Baja confiabilidad",
      "Costos elevados",
      "Poca redundancia",
      "Menor rendimiento"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red se usa para conectar sedes de una organización?",
    "options": [
      "LAN",
      "VPN",
      "VLAN",
      "Wi-Fi"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dirección IP podría reservarse para servidores?",
    "options": [
      "192.168.1.10",
      "192.168.1.50",
      "192.168.2.100",
      "192.168.3.200"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué paso asegura que los datos críticos estén protegidos?",
    "options": [
      "Selección de equipos",
      "Documentación",
      "Implementación de seguridad",
      "Evaluación de rendimiento"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja ofrece la planificación de direcciones IP?",
    "options": [
      "Aumenta el tráfico",
      "Mejora la administración",
      "Reduce la velocidad",
      "Disminuye la seguridad"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es la arquitectura de red?",
    "options": [
      "El diseño físico de los servidores",
      "El marco para especificar componentes y protocolos de red",
      "El software que gestiona los routers",
      "El cableado estructurado"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el objetivo principal de una arquitectura de red bien diseñada?",
    "options": [
      "Reducir el número de dispositivos",
      "Aumentar el número de usuarios",
      "Mejorar la conectividad y rendimiento",
      "Eliminar el uso de direcciones IP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué elemento permite identificar dispositivos en una red?",
    "options": [
      "MAC",
      "Dirección IP",
      "DNS",
      "Gateway"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué aspecto se debe considerar al diseñar una red empresarial?",
    "options": [
      "Solo el tipo de cable",
      "El número de empleados",
      "Tamaño, ancho de banda y método de transmisión",
      "El color de los dispositivos"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué permite una buena planificación de red?",
    "options": [
      "Aumentar el número de routers",
      "Mejor funcionamiento y escalabilidad",
      "Reducción de protocolos",
      "Eliminación de firewalls"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué permite la dirección IP en una arquitectura de red?",
    "options": [
      "Conectar solo servidores",
      "Identificar y enrutar dispositivos",
      "Eliminar el tráfico",
      "Aumentar la velocidad de los cables"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red se adapta mejor a las necesidades actuales de conectividad?",
    "options": [
      "Red analógica",
      "Red convergente",
      "Red dedicada",
      "Red de voz"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué se requiere para que una red sea rentable y fácil de administrar?",
    "options": [
      "Uso de cables largos",
      "Recursos y planificación adecuada",
      "Reducción de protocolos",
      "Eliminación de servidores"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa un diagrama de red?",
    "options": [
      "El número de usuarios",
      "La velocidad de conexión",
      "La estructura visual de la red",
      "El tipo de cable usado"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué propiedad permite que una red se recupere ante fallos?",
    "options": [
      "Escalabilidad",
      "Seguridad",
      "Tolerancia a fallos",
      "Calidad"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué característica permite que una red crezca sin afectar el rendimiento?",
    "options": [
      "Seguridad",
      "Escalabilidad",
      "Calidad",
      "Redundancia"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué permite la seguridad en una arquitectura de red?",
    "options": [
      "Aumentar la velocidad",
      "Proteger datos y dispositivos",
      "Reducir el número de routers",
      "Eliminar direcciones IP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué aspecto garantiza la confidencialidad de los datos en una red?",
    "options": [
      "Calidad del cable",
      "Seguridad",
      "Escalabilidad",
      "Tolerancia a fallos"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función tiene la gestión de red?",
    "options": [
      "Aumentar el tráfico",
      "Controlar y coordinar recursos",
      "Eliminar dispositivos",
      "Reducir el ancho de banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué permite establecer prioridades en el tráfico de red?",
    "options": [
      "Seguridad",
      "Calidad",
      "Escalabilidad",
      "Tolerancia a fallos"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué mecanismo permite supervisar el flujo de datos en una red?",
    "options": [
      "Patchbay",
      "Gestión de red",
      "Firewall"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica permite que una red se adapte a la demanda de los usuarios?",
    "options": [
      "Calidad",
      "Escalabilidad",
      "Seguridad",
      "Tolerancia a fallos"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuántos bits tiene una dirección IPv4?",
    "options": [
      "64",
      "128",
      "32",
      "16"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué formato tiene una dirección IPv4?",
    "options": [
      "Hexadecimal",
      "Binario",
      "Decimal con puntos",
      "Alfanumérico"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué parte de la dirección IPv4 identifica a la red?",
    "options": [
      "Parte de host",
      "Parte de red",
      "Parte de máscara",
      "Parte de gateway"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué define la división entre red y host en IPv4?",
    "options": [
      "Dirección MAC",
      "Máscara de subred",
      "Protocolo TCP",
      "DNS"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función tiene una dirección IPv4 en la transferencia de datos?",
    "options": [
      "Aumentar la velocidad",
      "Determinar la ruta de los paquetes",
      "Proteger la red",
      "Eliminar errores"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dispositivo usa tablas de enrutamiento para dirigir paquetes?",
    "options": [
      "Switch",
      "Firewall",
      "Router",
      "Servidor"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una limitación de IPv4?",
    "options": [
      "No permite subredes",
      "No soporta enrutamiento",
      "Número limitado de direcciones",
      "No funciona con routers"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué permite segmentar una red en subredes más pequeñas?",
    "options": [
      "NAT",
      "Subnetting",
      "DNS",
      "DHCP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de asignación realiza LACNIC a infraestructuras críticas?",
    "options": [
      "Macroasignación",
      "Microasignación",
      "Subnetting",
      "Reasignación"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué requisito debe cumplir un ISP para recibir un prefijo /24 a /22?",
    "options": [
      "Tener más de 100 clientes",
      "Justificar el uso del 25% del prefijo solicitado",
      "Tener un ASN",
      "Usar IPv6"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué sucede si un ISP renumera su red?",
    "options": [
      "Pierde el bloque IP",
      "Debe devolver el bloque anterior en 12 meses",
      "Recibe más direcciones",
      "No puede usar IPv6"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué debe incluir una solicitud de microasignación para un IXP?",
    "options": [
      "Solo el número de miembros",
      "Diagrama de red y plan de numeración",
      "Dirección MAC",
      "Contrato con LACNIC"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué documento se requiere para justificar una solicitud de IP?",
    "options": [
      "Contrato de internet",
      "Plan de crecimiento y servicios ofrecidos",
      "Factura de compra",
      "Manual de usuario"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué modelo usa LACNIC para distribuir direcciones IPv4?",
    "options": [
      "Predicción de mercado",
      "Lento inicio",
      "Asignación libre",
      "Subasta"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué significa ASN en redes?",
    "options": [
      "Asignación de Subredes Nacionales",
      "Autonomous System Number",
      "Área de Seguridad de la Red",
      "Análisis de Servicios de Nube"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo utiliza ASN para enrutar tráfico entre redes?",
    "options": [
      "DHCP",
      "BGP",
      "FTP",
      "HTTP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué permite tener un ASN propio?",
    "options": [
      "Usar direcciones privadas",
      "Gestionar rutas de forma independiente",
      "Eliminar el uso de routers",
      "Usar solo IPv6"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando inicia el proceso BGP en un router Cisco?",
    "options": [
      "start bgp",
      "router bgp [ASN]",
      "enable bgp",
      "set bgp"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué define el comando neighbor [IP] remote-as [ASN] en BGP?",
    "options": [
      "La IP del servidor DNS",
      "El vecino BGP y su ASN",
      "El gateway predeterminado",
      "La máscara de subred"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando anuncia una red pública en BGP (Cisco)?",
    "options": [
      "announce ip",
      "network [IP] mask [subnet]",
      "set route",
      "enable bgp"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta usa MikroTik para configurar BGP?",
    "options": [
      "/ip route",
      "/routing bgp",
      "/interface bgp",
      "/system bgp"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando verifica el estado de BGP en Cisco?",
    "options": [
      "show ip bgp summary",
      "ping bgp",
      "check bgp status",
      "show bgp route"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué permite una sesión BGP con múltiples proveedores?",
    "options": [
      "Reducción de tráfico",
      "Redundancia y optimización de rutas",
      "Uso exclusivo de IPv6",
      "Eliminación de subredes"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué se requiere para configurar BGP en un router?",
    "options": [
      "Dirección MAC",
      "ASN y direcciones IP públicas",
      "Contraseña de administrador",
      "Cable coaxial"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál fue la principal motivación para crear IPv6?",
    "options": [
      "Mejorar la velocidad de internet",
      "Aumentar la seguridad",
      "Expandir el espacio de direcciones",
      "Reducir el uso de routers"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuántos bits tiene una dirección IPv6?",
    "options": [
      "64",
      "128",
      "32",
      "256"
    ],
    "correct": 1
  },
  {
    "question": "6¿Qué protocolo permite la coexistencia de IPv4 e IPv6?",
    "options": [
      "TCP",
      "Dual Stack",
      "NAT",
      "DHCP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica permite iniciar conexiones en IPv4 e IPv6 y usar la más rápida?",
    "options": [
      "NAT64",
      "SLAAC",
      "Happy Eyeballs",
      "DHCPv6"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de dirección IPv6 se usa para comunicación local sin enrutamiento?",
    "options": [
      "GUA",
      "ULA",
      "Link Local",
      "DNSv6"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja ofrece IPv6 sobre IPv4?",
    "options": [
      "Menor consumo de energía",
      "Espacio de direcciones más amplio",
      "Mayor compatibilidad con redes antiguas",
      "Menor número de protocolos"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué mecanismo encapsula IPv6 dentro de IPv4?",
    "options": [
      "Dual Stack",
      "NAT64",
      "6to4",
      "SLAAC"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué registro DNS se usa para direcciones IPv6?",
    "options": [
      "A",
      "MX",
      "AAAA",
      "PTR"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué plataforma ofrece capacitación gratuita en IPv6 en América Latina?",
    "options": [
      "Cisco Academy",
      "Campus LACNIC",
      "Google Cloud",
      "AWS Training"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una desventaja del Dual Stack?",
    "options": [
      "No permite IPv6",
      "Requiere doble planificación y protección",
      "No funciona en redes móviles",
      "Elimina IPv4"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué significa LAN?",
    "options": [
      "Local Access Network",
      "Local Area Network",
      "Long Area Network",
      "Local Automated Network"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de los siguientes dispositivos se utiliza para ampliar la señal Wi-Fi en una red LAN?",
    "options": [
      "Router",
      "Switch",
      "Repetidor",
      "Firewall"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué componente de red se encarga de determinar la mejor ruta para enviar datos?",
    "options": [
      "Hub",
      "Switch",
      "Router",
      "Bridge"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el estándar más común para redes LAN cableadas?",
    "options": [
      "IEEE 802.11",
      "Bluetooth",
      "Ethernet",
      "Wi-Fi 6"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de red se forma cuando la conexión entre dispositivos es inalámbrica?",
    "options": [
      "LAN",
      "WAN",
      "WLAN",
      "MAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál de los siguientes ataques se considera pasivo?",
    "options": [
      "Sniffing",
      "Tampering",
      "Cracking",
      "Fragmentación"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué ataque consiste en modificar o borrar archivos en una red?",
    "options": [
      "Escaneo TCP",
      "Snooping",
      "Tampering",
      "Sniffing"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una medida efectiva para proteger una red LAN?",
    "options": [
      "Usar contraseñas simples",
      "Desactivar el firewall",
      "Actualizar software y firmware",
      "Compartir credenciales"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué sistema permite monitorear el tráfico de red y bloquear amenazas?",
    "options": [
      "SIEM",
      "IDS/IPS",
      "NAC",
      "RIP"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el eslabón más débil en la seguridad de una red LAN?",
    "options": [
      "El router",
      "El firewall",
      "El empleado",
      "El software"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el objetivo principal de los ataques de escaneo?",
    "options": [
      "Borrar archivos",
      "Escuchar tráfico",
      "Identificar puertos abiertos",
      "Infectar con virus"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de ataque fragmenta paquetes para evadir filtros?",
    "options": [
      "Sniffing",
      "Fragmentación",
      "Cracking",
      "Tampering"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ataque permite escuchar y descargar datos para manipulación posterior?",
    "options": [
      "Sniffing",
      "Snooping",
      "Escaneo TCP",
      "Cracking"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué ataque se basa en probar múltiples combinaciones de contraseñas?",
    "options": [
      "Escaneo",
      "Cracking",
      "Sniffing",
      "Tampering"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de ataque puede crear cuentas falsas en sistemas bancarios?",
    "options": [
      "Sniffing",
      "Escaneo",
      "Tampering",
      "Fragmentación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué medida ayuda a prevenir accesos no autorizados mediante verificación biométrica?",
    "options": [
      "AIDS/IPS",
      "Segmentación de red",
      "Verificación de identidad",
      "Actualización de software"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué herramienta divide la red LAN en segmentos separados?",
    "options": [
      "IDS",
      "VLAN",
      "NAT",
      "RIP"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una función del sistema SIEM?",
    "options": [
      "Repetir señales Wi-Fi",
      "Escanear puertos",
      "Correlacionar eventos de seguridad",
      "Traducir direcciones IP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué medida ayuda a evitar errores humanos en la seguridad de red?",
    "options": [
      "Contraseñas simples",
      "Educación del usuario",
      "Desactivar firewalls",
      "Uso de software obsoleto"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta impone políticas de acceso a dispositivos LAN?",
    "options": [
      "IDS",
      "NAC",
      "RIP",
      "OSPF"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es el enrutamiento?",
    "options": [
      "Proceso de escaneo de puertos",
      "Proceso de selección de rutas en una red",
      "Proceso de traducción de direcciones IP",
      "Proceso de segmentación de red"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una función principal de un enrutador?",
    "options": [
      "Escanear vulnerabilidades",
      "Determinar rutas",
      "Traducir direcciones NAT",
      "Crear VLAN"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de enrutamiento se configura manualmente?",
    "options": [
      "Dinámico",
      "Estático",
      "Automático",
      "Inteligente"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo utiliza recuentos de saltos para determinar rutas?",
    "options": [
      "OSPF",
      "BGP",
      "RIP",
      "NAT"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo se usa para comunicación entre sistemas autónomos en Internet?",
    "options": [
      "RIP",
      "OSPF",
      "BGP",
      "VLAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el propósito principal de NAT?",
    "options": [
      "Aumentar la velocidad de red",
      "Traducir direcciones IPv4 privadas a públicas",
      "Escanear puertos",
      "Crear VLAN"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de dirección NAT representa al dispositivo interno traducido?",
    "options": [
      "Dirección global externa",
      "Dirección local interna",
      "Dirección global interna",
      "Dirección local externa"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dirección NAT representa al servidor web externo?",
    "options": [
      "Dirección local interna",
      "Dirección global interna",
      "Dirección global externa",
      "Dirección local externa"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué dispositivo realiza la traducción NAT en la red?",
    "options": [
      "Switch",
      "Repetidor",
      "Router",
      "Firewall"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de dirección NAT aparece en la red externa pero pertenece a un dispositivo interno?",
    "options": [
      "Dirección global interna",
      "Dirección local externa",
      "Dirección global externa",
      "Dirección local interna"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué dirección NAT representa al dispositivo de destino desde la perspectiva del dispositivo interno?",
    "options": [
      "Dirección local interna",
      "Dirección global externa",
      "Dirección local externa",
      "Dirección global interna"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de dirección NAT aparece en la red interna pero representa un dispositivo externo?",
    "options": [
      "Dirección local externa",
      "Dirección global interna",
      "Dirección local interna",
      "Dirección global externa"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué dirección NAT se traduce cuando un paquete sale de la red interna?",
    "options": [
      "Dirección global externa",
      "Dirección local interna",
      "Dirección local externa",
      "Dirección global interna"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dirección NAT se utiliza para identificar el origen del tráfico desde la perspectiva del servidor externo?",
    "options": [
      "Dirección local interna",
      "Dirección global interna",
      "Dirección local externa",
      "Dirección global externa"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dispositivo actúa como frontera entre redes internas y externas en NAT?",
    "options": [
      "Switch",
      "Repetidor",
      "Router NAT",
      "Firewall"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo de enrutamiento recopila información de todos los enrutadores para determinar la mejor ruta?",
    "options": [
      "RIP",
      "BGP",
      "OSPF",
      "NAT"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo de enrutamiento se considera obsoleto para redes grandes?",
    "options": [
      "RIP",
      "OSPF",
      "BGP",
      "NAT"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué métrica utiliza RIP para determinar rutas?",
    "options": [
      "Ancho de banda",
      "Retraso",
      "Recuento de saltos",
      "Seguridad"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo gestiona la comunicación entre sistemas autónomos en Internet?",
    "options": [
      "OSPF",
      "RIP",
      "BGP",
      "VLAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué número identifica a un sistema autónomo en BGP?",
    "options": [
      "IP",
      "MAC",
      "ASN",
      "VLAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el propósito del direccionamiento IP?",
    "options": [
      "Aumentar la velocidad de red",
      "Permitir la comunicación entre hosts",
      "Traducir protocolos",
      "Crear VLAN"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué versión de IP proporciona direccionamiento jerárquico?",
    "options": [
      "IPv3",
      "IPv4",
      "IPv2",
      "MAC"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red utiliza direcciones privadas y NAT para conectarse a Internet?",
    "options": [
      "Red pública",
      "Red interna",
      "Red externa",
      "Red autónoma"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dirección IP se traduce en NAT cuando el tráfico es saliente?",
    "options": [
      "Dirección global externa",
      "Dirección local interna",
      "Dirección local externa",
      "Dirección global interna"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dirección IP se mantiene sin traducir en la mayoría de los casos?",
    "options": [
      "Dirección local interna",
      "Dirección global interna",
      "Dirección global externa",
      "Dirección local externa"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué dispositivo conecta una red LAN a Internet?",
    "options": [
      "Switch",
      "Hub",
      "Router",
      "Repetidor"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué norma regula las conexiones inalámbricas en redes LAN?",
    "options": [
      "IEEE 802.3",
      "IEEE 802.11",
      "IEEE 802.15",
      "IEEE 802.1Q"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué componente de red permite conectar múltiples dispositivos en una LAN?",
    "options": [
      "Firewall",
      "Switch",
      "Repetidor",
      "Router"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red se limita a un área pequeña como una oficina o casa?",
    "options": [
      "WAN",
      "MAN",
      "LAN",
      "WLAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de red LAN utiliza señales inalámbricas?",
    "options": [
      "Ethernet",
      "VLAN",
      "WLAN",
      "MAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué herramienta permite detectar y prevenir intrusiones en la red?",
    "options": [
      "SIEM",
      "IDS/IPS",
      "VLAN",
      "NAT"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué práctica ayuda a evitar vulnerabilidades por software obsoleto?",
    "options": [
      "Escaneo de puertos",
      "Actualización periódica",
      "Segmentación de red",
      "Uso de contraseñas simples"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de ataque se basa en ingeniería social?",
    "options": [
      "Fragmentación",
      "Phishing",
      "Cracking",
      "Snooping"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta recopila y analiza registros de dispositivos de red?",
    "options": [
      "IDS",
      "SIEM",
      "NAC",
      "RIP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué medida de seguridad se basa en cambiar contraseñas regularmente?",
    "options": [
      "Segmentación",
      "Educación del usuario",
      "Protocolos sólidos de contraseña",
      "Escaneo de vulnerabilidades"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué dispositivo puede actuar como balanceador de carga en una red?",
    "options": [
      "Switch",
      "Router",
      "Hub",
      "Firewall"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de ataque puede saturar los filtros de red con paquetes pequeños?",
    "options": [
      "Cracking",
      "Fragmentación",
      "Sniffing",
      "Escaneo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red utiliza direcciones IP públicas directamente?",
    "options": [
      "Red interna",
      "Red privada",
      "Red externa",
      "Red NAT"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo permite que los routers se adapten a cambios en la red?",
    "options": [
      "RIP",
      "OSPF",
      "BGP",
      "Enrutamiento dinámico"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué es un filtro en sistemas de señales?",
    "options": [
      "Un amplificador",
      "Un dispositivo que modifica señales según su frecuencia",
      "Un convertidor digital",
      "Un oscilador"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa la función de transferencia?",
    "options": [
      "La impedancia del sistema",
      "La relación entre entrada y salida del filtro",
      "La frecuencia de corte",
      "El tipo de filtro"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué indica el parámetro S21?",
    "options": [
      "Pérdidas de retorno",
      "Pérdidas de inserción",
      "Impedancia de entrada",
      "Retardo de grupo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué indica el parámetro S11?",
    "options": [
      "Pérdidas de inserción",
      "Pérdidas de retorno",
      "Banda de paso",
      "Retardo de grupo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro permite el paso de frecuencias bajas?",
    "options": [
      "Paso Alto",
      "Paso Banda",
      "Paso Bajo",
      "Banda Eliminada"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro elimina una banda específica de frecuencias?",
    "options": [
      "Paso Bajo",
      "Banda Eliminada",
      "Paso Alto",
      "Paso Banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa el diagrama de Bode?",
    "options": [
      "La potencia de salida",
      "La respuesta en frecuencia del sistema",
      "La impedancia",
      "El tipo de filtro"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro indica la frecuencia donde comienza la atenuación?",
    "options": [
      "Banda de paso",
      "Frecuencia de corte",
      "Rizado",
      "Retardo de grupo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro tiene rizado en la banda de paso?",
    "options": [
      "Butterworth",
      "Chebyshev I",
      "Bessel",
      "Chebyshev II"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro tiene rizado en la banda de rechazo?",
    "options": [
      "Butterworth",
      "Chebyshev II",
      "Bessel",
      "Chebyshev I"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro tiene una banda de paso sin rizado y cambio suave?",
    "options": [
      "Butterworth",
      "Chebyshev I",
      "Elíptico",
      "Bessel"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro tiene retardo de grupo plano?",
    "options": [
      "Chebyshev I",
      "Elíptico",
      "Bessel",
      "Butterworth"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tecnología permite frecuencias mayores a 1 GHz?",
    "options": [
      "Filtros LC",
      "Filtros digitales",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tecnología se basa en software?",
    "options": [
      "Filtros LC",
      "Filtros digitales",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro indica la adaptación del filtro?",
    "options": [
      "Rizado",
      "Pérdidas de retorno",
      "Frecuencia de corte",
      "Orden del filtro"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro se relaciona con la energía almacenada?",
    "options": [
      "Orden del filtro",
      "Rizado",
      "Frecuencia de corte",
      "Retardo de grupo"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro tiene respuesta simétrica?",
    "options": [
      "Filtros con ceros mal ajustados",
      "Filtros todo polos",
      "Filtros digitales",
      "Filtros LC"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro mide el tiempo de paso de la señal?",
    "options": [
      "Retardo de grupo",
      "Retardo de fase",
      "Pérdidas de retorno",
      "Rizado"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro tiene ceros en la función de transferencia?",
    "options": [
      "Butterworth",
      "Elíptico",
      "Chebyshev I",
      "Bessel"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología permite re-sintonización?",
    "options": [
      "Filtros digitales",
      "Filtros LC",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro tiene picos de retardo en ceros de la banda de rechazo?",
    "options": [
      "Butterworth",
      "Elíptico",
      "Bessel",
      "Chebyshev I"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro se acumula en los extremos de la banda en filtros todo polos?",
    "options": [
      "Retardo de grupo",
      "Retardo de fase",
      "Pérdidas de inserción",
      "Rizado"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro tiene cambio brusco y sin rizado en la banda de paso?",
    "options": [
      "Chebyshev I",
      "Chebyshev II",
      "Elíptico",
      "Bessel"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué tecnología tiene problemas de tolerancia y difícil diseño?",
    "options": [
      "Filtros digitales",
      "Cavidades resonantes",
      "Filtros LC",
      "Filtros coaxiales"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro tiene rizado solo en la banda de paso?",
    "options": [
      "Chebyshev I",
      "Chebyshev II",
      "Elíptico",
      "Bessel"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué parámetro se calcula con una fórmula específica según el tipo de filtro?",
    "options": [
      "Orden del filtro",
      "Frecuencia de corte",
      "Rizado",
      "Retardo de grupo"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué herramienta comercial se puede usar para diseñar filtros LC?",
    "options": [
      "MATLAB",
      "RF Tools",
      "Excel",
      "LTSpice"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué tipo de filtro tiene pendiente de atenuación muy rápida?",
    "options": [
      "Butterworth",
      "Chebyshev I",
      "Elíptico",
      "Bessel"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro tiene pendiente de atenuación muy suave?",
    "options": [
      "Elíptico",
      "Bessel",
      "Chebyshev I",
      "Chebyshev II"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro tiene cambio suave en el retardo de grupo?",
    "options": [
      "Butterworth",
      "Chebyshev I",
      "Elíptico",
      "Bessel"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro tiene pico de retardo de grupo en la frecuencia de corte?",
    "options": [
      "Butterworth",
      "Chebyshev I",
      "Elíptico",
      "Bessel"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro tiene muy alta atenuación en la banda de rechazo?",
    "options": [
      "Butterworth",
      "Chebyshev I",
      "Bessel",
      "Elíptico"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué tipo de filtro tiene rizado en ambas bandas?",
    "options": [
      "Butterworth",
      "Chebyshev I",
      "Elíptico",
      "Bessel"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro tiene función de transferencia sin ceros?",
    "options": [
      "Butterworth",
      "Elíptico",
      "Chebyshev II",
      "Bessel"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tecnología tiene limitaciones por valores comerciales?",
    "options": [
      "Filtros digitales",
      "Filtros LC",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología permite diseño fácil con modelos analíticos?",
    "options": [
      "Filtros digitales",
      "Filtros LC",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología permite montaje en guías de onda?",
    "options": [
      "Filtros digitales",
      "Filtros LC",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro requiere simulación electromagnética para optimización?",
    "options": [
      "Filtros digitales",
      "Filtros LC",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro puede ser planar, coaxial o guía de onda?",
    "options": [
      "Filtros digitales",
      "Filtros LC",
      "Cavidades resonantes",
      "Filtros coaxiales"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué parámetro puede provocar errores de modulación si está mal diseñado?",
    "options": [
      "Rizado",
      "Retardo de grupo",
      "Frecuencia de corte",
      "Pérdidas de retorno"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué componentes forman un filtro acoplado?",
    "options": [
      "Resistencias y transistores",
      "Inductores y condensadores",
      "Diodos y capacitores",
      "Transistores y bobinas"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una aplicación común de los filtros acoplados?",
    "options": [
      "Control de temperatura",
      "Sistemas de radar",
      "Iluminación LED",
      "Control de motores"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de ruido ayudan a bloquear los filtros acoplados?",
    "options": [
      "Ruido térmico",
      "Ruido electromagnético (EMI)",
      "Ruido acústico",
      "Ruido mecánico"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro permite el paso de un rango específico de frecuencias?",
    "options": [
      "Filtro paso bajo",
      "Filtro paso alto",
      "Filtro paso banda",
      "Filtro de rechazo de banda"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué se necesita para un buen rendimiento práctico de un filtro acoplado?",
    "options": [
      "Uso de transistores de alta velocidad",
      "Componentes de alta calidad",
      "Baja temperatura de operación",
      "Alta corriente de entrada"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro bloquea un rango específico de frecuencias?",
    "options": [
      "Paso bajo",
      "Paso alto",
      "Paso banda",
      "Rechazo de banda"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué principio de diseño comparten los filtros acoplados con los filtros adaptados?",
    "options": [
      "Minimización de voltaje",
      "Maximización de la relación señal-a-ruido (SNR)",
      "Reducción de temperatura",
      "Aumento de corriente"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué propiedad permite separar señales deseadas de las no deseadas?",
    "options": [
      "Acoplamiento entre resonadores",
      "Uso de transistores",
      "Baja impedancia",
      "Alta corriente"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro deja pasar solo las frecuencias bajas?",
    "options": [
      "Paso alto",
      "Paso banda",
      "Paso bajo",
      "Rechazo de banda"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué constante física aparece en la fórmula de la densidad espectral de ruido térmico?",
    "options": [
      "Planck",
      "Boltzmann",
      "Faraday",
      "Newton"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa \"T\" en la fórmula de ruido térmico?",
    "options": [
      "Tiempo de respuesta",
      "Temperatura absoluta",
      "Tensión de entrada",
      "Transmisión de señal"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué significa \"No\" en el contexto del ruido térmico?",
    "options": [
      "Nivel de oscilación",
      "Número de orden",
      "Densidad espectral de potencia de ruido",
      "Nodo de operación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro deja pasar solo las frecuencias altas?",
    "options": [
      "Paso bajo",
      "Paso alto",
      "Paso banda",
      "Rechazo de banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué se requiere para lograr un buen rendimiento en filtros acoplados?",
    "options": [
      "Baja resistencia",
      "Componentes de alta calidad",
      "Alta temperatura",
      "Baja frecuencia"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de diseño tienen los filtros acoplados de orden N?",
    "options": [
      "N secciones",
      "N+1 secciones",
      "N-1 secciones",
      "2N secciones"
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es la función principal de un filtro acoplado en sistemas digitales?",
    "options": [
      "Aumentar la velocidad de transmisión",
      "Detectar símbolos en señales ruidosas",
      "Reducir el voltaje",
      "Controlar la temperatura"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de señal se busca detectar con un filtro acoplado?",
    "options": [
      "Señal continua",
      "Señal desconocida",
      "Señal conocida (símbolo)",
      "Señal de error"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de ruido se considera en el diseño de filtros acoplados?",
    "options": [
      "Ruido blanco aditivo gaussiano",
      "Ruido de fase",
      "Ruido de flicker",
      "Ruido de disparo"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué propiedad matemática se usa para describir la respuesta de un filtro?",
    "options": [
      "Voltaje pico",
      "Módulo al cuadrado de H(f)",
      "Corriente máxima",
      "Impedancia total"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué permite el ajuste del acoplamiento en un filtro acoplado?",
    "options": [
      "Cambiar la impedancia",
      "Modificar la temperatura",
      "Obtener propiedades de filtrado deseadas",
      "Aumentar la corriente"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué componentes forman un filtro acoplado?",
    "options": [
      "Resistencias y diodos",
      "Transistores y capacitores",
      "Inductores y capacitores",
      "LEDs y bobinas"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una función principal de los filtros acoplados?",
    "options": [
      "Aumentar la potencia de la señal",
      "Detectar símbolos en señales ruidosas",
      "Convertir señales analógicas a digitales",
      "Amplificar señales"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de ruido ayudan a bloquear los filtros acoplados?",
    "options": [
      "Ruido térmico",
      "Ruido electromagnético (EMI)",
      "Ruido de cuantización",
      "Ruido de disparo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro permite el paso de frecuencias bajas?",
    "options": [
      "Paso alto",
      "Paso banda",
      "Paso bajo",
      "Rechazo de banda"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué propiedad permite separar señales deseadas de no deseadas?",
    "options": [
      "Amplificación",
      "Acoplamiento",
      "Filtrado",
      "Modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué determina las características de filtrado en un filtro acoplado?",
    "options": [
      "La resistencia del circuito",
      "El tipo de señal",
      "El acoplamiento entre resonadores",
      "La temperatura ambiente"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro bloquea un rango específico de frecuencias?",
    "options": [
      "Paso bajo",
      "Paso alto",
      "Paso banda",
      "Rechazo de banda"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué se necesita para un buen rendimiento práctico de los filtros acoplados?",
    "options": [
      "Componentes baratos",
      "Componentes de alta calidad",
      "Señales de baja frecuencia",
      "Temperatura constante"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de diseño se usa en filtros acoplados de orden N?",
    "options": [
      "N secciones",
      "N+1 secciones",
      "N-1 secciones",
      "2N secciones"
    ],
    "correct": 1
  },
  {
    "question": "¿En qué aplicaciones se usan comúnmente los filtros acoplados?",
    "options": [
      "Fotografía digital",
      "Sistemas de radar",
      "Procesamiento de imágenes",
      "Compresión de audio"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de señal se busca detectar con filtros acoplados?",
    "options": [
      "Señal continua",
      "Señal conocida (símbolo)",
      "Señal aleatoria",
      "Señal de ruido"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de ruido se considera en el diseño de filtros de acoplado?",
    "options": [
      "Ruido blanco aditivo gaussiano",
      "Ruido impulsivo",
      "Ruido de fase",
      "Ruido de flicker"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de filtro deja pasar un rango de frecuencias?",
    "options": [
      "Paso bajo",
      "Paso alto",
      "Paso banda",
      "Rechazo de banda"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué propiedad mejora la selectividad del filtro?",
    "options": [
      "El número de resistencias",
      "El tipo de señal",
      "El acoplamiento ajustado",
      "La longitud del cable"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de diseño se basa en múltiples resonadores acoplados?",
    "options": [
      "Filtro digital",
      "Filtro adaptativo",
      "Filtro acoplado",
      "Filtro activo"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la principal función del filtro de coseno elevado?",
    "options": [
      "Aumentar la amplitud de la señal",
      "Minimizar la interferencia intersímbolo (ISI)",
      "Modificar la frecuencia portadora",
      "Eliminar el ruido térmico"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué forma tiene la respuesta en frecuencia del filtro de coseno elevado?",
    "options": [
      "Triangular",
      "Rectangular",
      "Coseno sobre el eje horizontal",
      "Exponencial"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué parámetro ajusta el ancho de banda del filtro?",
    "options": [
      "Frecuencia de muestreo",
      "Factor de roll-off (α)",
      "Amplitud de la señal",
      "Número de símbolos"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro es el de coseno elevado?",
    "options": [
      "Filtro digital",
      "Filtro Nyquist",
      "Filtro activo",
      "Filtro adaptativo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué forma tiene la respuesta en el tiempo del filtro de coseno elevado?",
    "options": [
      "Rectangular",
      "Coseno",
      "Seno",
      "Exponencial"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función matemática define el filtro de coseno elevado?",
    "options": [
      "h(t) = cos(πt)",
      "h(t) = sinc(t/T) * cos(παt/T) / (1 - (2αt/T)^2)",
      "h(t) = e^(-t)",
      "h(t) = tan(πt/T)"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa el parámetro T en la fórmula del filtro?",
    "options": [
      "Tiempo de muestreo t",
      "Periodo del símbolo T",
      "Frecuencia de corte",
      "Ancho de banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece el filtro de coseno elevado en la transmisión digital?",
    "options": [
      "Aumenta la potencia de la señal",
      "Reduce el ancho de banda",
      "Minimiza errores por ISI",
      "Elimina la modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de diseño se usa para dividir el filtrado entre transmisor y receptor?",
    "options": [
      "Filtro de coseno elevado de raíz cuadrada",
      "Filtro paso bajo",
      "Filtro adaptativo",
      "Filtro de rechazo de banda"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de interferencia combate filtro de coseno elevado?",
    "options": [
      "Interferencia de canal",
      "Interferencia intersímbolo ISI",
      "Interferencia de ruido blanco",
      "Interferencia de fase"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de señal se modela con filtro de coseno elevado antes de transmitir?",
    "options": [
      "Señal analógica",
      "Señal de ruido",
      "Señal digital",
      "Señal de control"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja tiene dividir el filtrado entre transmisor y receptor?",
    "options": [
      "Aumenta la potencia",
      "Reduce el número de símbolos",
      "Minimiza la ISI",
      "Elimina la modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué significa PAM en telecomunicaciones?",
    "options": [
      "Pulse Amplitude Modulation",
      "Phase Amplitude Multiplexing",
      "Power Amplitude Modulation",
      "Packet Allocation Method"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué representa \"M\" en PAM M-ary?",
    "options": [
      "Número de canales",
      "Número de símbolos por segundo",
      "Número de niveles de amplitud posibles",
      "Número de frecuencias"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de señal se transmite en PAM M-ary en banda base?",
    "options": [
      "Señal modulada en frecuencia",
      "Señal sin portadora",
      "Señal de ruido",
      "Señal de control"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué forma pueden tener los pulsos en PAM M-ary?",
    "options": [
      "Triangulares",
      "Sinc o rectangulares",
      "Coseno elevado",
      "Modulados en fase"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja tiene aumentar el valor de M en PAM M-ary?",
    "options": [
      "Menor eficiencia espectral",
      "Mayor sensibilidad al ruido",
      "Mayor eficiencia espectral",
      "Menor número de símbolos"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué desventaja tiene aumentar M en PAM M-ary?",
    "options": [
      "Menor velocidad de transmisión",
      "Mayor separación entre niveles",
      "Mayor sensibilidad al ruido",
      "Menor número de bits por símbolo"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa un símbolo digital en PAM M-ary?",
    "options": [
      "Un solo bit",
      "Un pulso de frecuencia",
      "Varios bits",
      "Un código de error"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué hace el receptor en una transmisión PAM M-ary?",
    "options": [
      "Modula la señal",
      "Detecta la frecuencia",
      "Detecta la amplitud y la convierte en bits",
      "Elimina el ruido"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de transmisión se realiza en PAM M-ary en banda base?",
    "options": [
      "Transmisión modulada en frecuencia",
      "Transmisión directa sin portadora",
      "Transmisión por multiplexación",
      "Transmisión por modulación de fase"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué describe mejor el canal AWGN?",
    "options": [
      "Un canal sin ruido",
      "Un canal con interferencia de fase",
      "Un canal con ruido aditivo blanco gaussiano",
      "Un canal con modulación digital"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la ecuación y=x+n?",
    "options": [
      "La modulación de frecuencia",
      "La transmisión en un canal sin ruido",
      "La transmisión en un canal AWGN",
      "La codificación de fuente"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué implica convertir un canal escalar en uno vectorial?",
    "options": [
      "Transmitir una señal más fuerte",
      "Transmitir múltiples señales simultáneamente",
      "Reducir el ruido",
      "Usar una sola antena"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa la ecuación y=Hx+n?",
    "options": [
      "Un canal escalar",
      "Un canal sin ruido",
      "Un canal vectorial con ruido",
      "Un sistema de modulación analógica"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja ofrece la conversión a canal vectorial?",
    "options": [
      "Menor consumo de energía",
      "Mayor complejidad computacional",
      "Mejora la eficiencia espectral",
      "Reducción de la modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué mide la curva de probabilidad de error vs SNR?",
    "options": [
      "La velocidad de transmisión",
      "La calidad del canal",
      "El rendimiento del receptor",
      "La potencia de la señal"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa el histograma de la señal recibida?",
    "options": [
      "La potencia de transmisión",
      "La distribución de los bits recibidos",
      "La modulación de la señal",
      "La codificación de canal"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué forma tiene la distribución de los bits en el histograma?",
    "options": [
      "Uniforme",
      "Exponencial",
      "Gaussiana",
      "Binomial"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa el SNR de 5 dB en el histograma?",
    "options": [
      "Señal más débil que el ruido",
      "Señal más fuerte que el ruido",
      "Señal sin ruido",
      "Señal modulada en frecuencia"
    ],
    "correct": 1
  },
  {
    "question": "¿Cómo decide el receptor de correlación el bit recibido?",
    "options": [
      "Por la frecuencia de la señal",
      "Por el signo de la señal recibida",
      "Por la amplitud de la señal",
      "Por la fase de la señal"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es un receptor de correlación?",
    "options": [
      "Un modulador de señal",
      "Un sistema de codificación",
      "Un detector basado en comparación de señales",
      "Un amplificador de ruido"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué es un filtro acoplado?",
    "options": [
      "Un filtro que elimina ruido",
      "Un filtro que maximiza el SNR",
      "Un filtro de modulación",
      "Un filtro de frecuencia"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué forma tiene la respuesta impulsiva de un filtro acoplado?",
    "options": [
      "h(t)=s(t)",
      "h(t)=s(T+t)",
      "h(t)=s(T−t)",
      "h(t)=s(t−T)"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué operación realiza el filtro acoplado?",
    "options": [
      "Multiplicación",
      "Correlación",
      "Convolución",
      "Integración directa"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tienen en común el receptor de correlación y el filtro acoplado?",
    "options": [
      "Ambos amplifican la señal",
      "Ambos eliminan el ruido",
      "Ambos detectan señales conocidas en ruido",
      "Ambos modulan la señal"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la fórmula ?",
    "options": [
      "Convolución",
      "Correlación",
      "Modulación",
      "Detección de errores"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa la fórmula ?",
    "options": [
      "Correlación",
      "Modulación",
      "filtro acoplado",
      "6Codificación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué es una señal de energía mínima?",
    "options": [
      "Una señal con alta potencia",
      "Una señal que usa la menor energía posible",
      "Una señal sin modulación",
      "Una señal sin ruido"
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué se usan señales de energía mínima?",
    "options": [
      "Para aumentar el ruido",
      "Para reducir la velocidad",
      "Para reducir el consumo energético",
      "Para aumentar la modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa el valor de frontera en un receptor?",
    "options": [
      "El punto de máxima energía",
      "El umbral de decisión",
      "El punto de modulación",
      "El nivel de ruido"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué sucede si se reduce el valor de A en BPSK?",
    "options": [
      "Se aumenta la separación entre símbolos",
      "Se reduce la probabilidad de error",
      "Se reduce la energía transmitida",
      "Se elimina el ruido"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el valor de frontera más común en BPSK?",
    "options": [
      "1",
      "-1",
      "0",
      "A"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la señal r=s+n?",
    "options": [
      "Señal modulada",
      "Señal transmitida sin ruido",
      "Señal recibida con ruido",
      "Señal codificada"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué decide el receptor si r>0?",
    "options": [
      "Bit 0",
      "Bit 1",
      "Error",
      "Ruido"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de modulación usa BPSK?",
    "options": [
      "Amplitud",
      "Frecuencia",
      "Fase",
      "Tiempo"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué significa MIMO?",
    "options": [
      "Modulación Inversa de Muestras",
      "Multiplexación Interna de Módulos",
      "Multiple Input Multiple Output",
      "Módulo Interno de Modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja ofrece MIMO?",
    "options": [
      "Reduce la velocidad de transmisión",
      "Aumenta la interferencia",
      "Mejora la eficiencia espectral",
      "Elimina el ruido"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la matriz H en y=Hx+n?",
    "options": [
      "Ruido del canal",
      "Señal transmitida",
      "Matriz del canal",
      "Codificador"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de modulación usa QPSK?",
    "options": [
      "Amplitud",
      "Frecuencia",
      "Fase",
      "Tiempo"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ventaja tiene QPSK sobre BPSK?",
    "options": [
      "Menor velocidad",
      "Mayor eficiencia espectral",
      "Menor complejidad",
      "Menor potencia"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa el diagrama señal-espacio?",
    "options": [
      "La codificación de fuente",
      "La modulación de frecuencia",
      "La representación de símbolos en el plano complejo",
      "La potencia de la señal"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué mide la densidad espectral?",
    "options": [
      "La energía total",
      "La distribución de energía en frecuencia",
      "La velocidad de transmisión",
      "El tipo de modulación"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de modulación usa ASK?",
    "options": [
      "Fase",
      "Frecuencia",
      "Amplitud",
      "Tiempo"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de modulación usa FSK?",
    "options": [
      "Fase",
      "Frecuencia",
      "Amplitud",
      "Tiempo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa QPSK offset?",
    "options": [
      "Modulación de amplitud",
      "Modulación de fase con desfase temporal",
      "Codificación de fuente",
      "Señal sin ruido"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa el término \"codificación espacial\" en sistemas MIMO?",
    "options": [
      "Codificación de bits en tiempo",
      "Codificación de bits en frecuencia",
      "Distribución de datos entre múltiples antenas",
      "Codificación de fuente"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué sucede cuando se superponen las distribuciones de bits en el histograma?",
    "options": [
      "Se mejora la detección",
      "Se reduce el ruido",
      "Aumenta la probabilidad de error",
      "Se elimina la interferencia"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de señal se utiliza en BPSK?",
    "options": [
      "Señal de amplitud variable",
      "Señal de frecuencia modulada",
      "Señal de fase binaria",
      "Señal de tiempo discreto"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa el símbolo +1 en BPSK?",
    "options": [
      "Bit 0",
      "Bit 1",
      "Ruido",
      "Señal de error"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa el símbolo −1 en BPSK?",
    "options": [
      "Bit 1",
      "Bit 0",
      "Señal de interferencia",
      "Señal modulada"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ocurre si el valor recibido está cerca de 0 en un receptor de correlación?",
    "options": [
      "Se detecta el bit con certeza",
      "Se reduce la probabilidad de error",
      "Hay mayor probabilidad de error",
      "Se elimina el ruido"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la matriz H en un sistema con 2 transmisores y 2 receptores?",
    "options": [
      "Una matriz de codificación",
      "Una matriz de ruido",
      "Una matriz de canal de 2x2",
      "Una matriz de modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué técnica permite mejorar la robustez frente al ruido en sistemas MIMO?",
    "options": [
      "Modulación de amplitud",
      "Codificación espacial",
      "Reducción de la frecuencia",
      "Eliminación de la portadora"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de canal se modela con vectores y matrices?",
    "options": [
      "Canal escalar",
      "Canal analógico",
      "Canal vectorial",
      "Canal de modulación"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué operación matemática realiza el receptor de correlación?",
    "options": [
      "Suma de señales",
      "Multiplicación de señales",
      "Integración del producto de señales",
      "Diferenciación de señales"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la métrica BER en comunicaciones digitales?",
    "options": [
      "La tasa de bits transmitidos correctamente.",
      "La proporción de bits erróneos respecto al total transmitido.",
      "La cantidad de símbolos por segundo.",
      "La potencia de la señal en el canal"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la diferencia entre BER y SER?",
    "options": [
      "BER mide errores por símbolo, SER por bit.",
      "BER se usa en señales analógicas, SER en digitales.",
      "BER mide errores por bit, SER por símbolo.",
      "No hay diferencia entre BER y SER."
    ],
    "correct": 2
  },
  {
    "question": "¿Cómo afecta la relación señal/ruido (SNR) al BER?",
    "options": [
      "A mayor SNR, mayor BER.",
      "A mayor SNR, menor BER.",
      "La SNR no afecta el BER.",
      "A menor SNR, menor BER."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de modulación digital representa cada bit mediante una fase distinta?",
    "options": [
      "QPSK",
      "BFSK",
      "BPSK",
      "ASK"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una característica de la detección coherente?",
    "options": [
      "No requiere sincronización.",
      "Es menos precisa que la detección no coherente.",
      "Requiere sincronización con la señal portadora.",
      "Se basa en la energía de la señal."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una ventaja de la detección no coherente?",
    "options": [
      "Mayor precisión.",
      "Menor complejidad.",
      "Mayor eficiencia espectral.",
      "Menor BER."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué caracteriza a un canal discreto sin memoria?",
    "options": [
      "La salida depende de todos los símbolos anteriores.",
      "La salida depende solo del símbolo actual.",
      "Solo transmite señales analógicas.",
      "Tiene una capacidad infinita."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa la probabilidad 'p' en un canal binario simétrico (BSC)?",
    "options": [
      "La probabilidad de transmitir un bit.",
      "La probabilidad de que un bit se reciba correctamente.",
      "La probabilidad de error al recibir un bit.",
      "La velocidad de transmisión del canal."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ocurre con la capacidad del canal binario simétrico cuando la probabilidad de error p = 0.5?",
    "options": [
      "La capacidad es máxima.",
      "La capacidad es mínima, igual a cero.",
      "La capacidad es igual a 0.5.",
      "La capacidad no cambia."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una ventaja del QPSK offset respecto al QPSK convencional?",
    "options": [
      "Mayor variación de fase.",
      "Mayor BER.",
      "Evita cruces por cero.",
      "Menor eficiencia espectral."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la función Q en la fórmula del BER para BPSK?",
    "options": [
      "La energía de la señal.",
      "La densidad espectral del ruido.",
      "La cola de la distribución normal.",
      "La tasa de transmisión."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de modulación representa cada bit por una frecuencia distinta?",
    "options": [
      "BPSK",
      "QPSK",
      "BFSK",
      "ASK"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ocurre en la detección coherente de señales digitales?",
    "options": [
      "Se mide la energía de la señal.",
      "Se compara la fase con una referencia sincronizada.",
      "Se ignora la fase de la señal.",
      "Se utiliza una señal aleatoria como referencia."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de canal tiene una probabilidad de transición constante y no depende de símbolos anteriores?",
    "options": [
      "Canal con memoria.",
      "Canal analógico.",
      "Canal discreto sin memoria.",
      "Canal de banda ancha."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de canal tiene una probabilidad de error igual para los bits 0 y 1?",
    "options": [
      "Canal binario asimétrico.",
      "Canal discreto sin memoria.",
      "Canal binario simétrico.",
      "Canal de modulación ASK."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ocurre con la capacidad del canal cuando la probabilidad de error es cero?",
    "options": [
      "La capacidad es mínima.",
      "La capacidad es máxima.",
      "La capacidad es negativa.",
      "La capacidad es constante."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja tiene el QPSK offset respecto al QPSK convencional?",
    "options": [
      "Mayor variación de fase.",
      "Evita cruces por cero.",
      "Menor eficiencia espectral.",
      "Mayor complejidad."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa la densidad espectral de potencia (PSD)?",
    "options": [
      "La cantidad de bits transmitidos por segundo.",
      "La distribución de potencia de una señal en frecuencia.",
      "La tasa de error de símbolo.",
      "La eficiencia de la modulación."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué modulación transmite el doble de bits por símbolo que BPSK?",
    "options": [
      "ASK",
      "BFSK",
      "QPSK",
      "PSK"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la principal diferencia entre una señal analógica y una digital?",
    "options": [
      "Las analógicas son discretas y las digitales continuas",
      "Las analógicas son continuas y las digitales discretas",
      "Ambas son continuas",
      "Ambas son discretas"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica hace que las señales digitales sean más resistentes al ruido?",
    "options": [
      "Su continuidad",
      "Su codificación binaria",
      "Su amplitud variable",
      "Su forma sinusoidal"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de las siguientes es un ejemplo de señal analógica?",
    "options": [
      "Datos en una computadora",
      "Voz captada por un micrófono",
      "Código binario",
      "Imagen digital"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de señal se repite en intervalos regulares?",
    "options": [
      "Aperiódica",
      "Periódica",
      "Aleatoria",
      "Determinística"
    ],
    "correct": 1
  },
  { 
    "question": "Una señal de voz durante una conversación es:",
    "options": [
      "Periódica",
      "No periódica",
      "Digital",
      "Cuadrada"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la diferencia entre señales determinísticas y aleatorias?",
    "options": [
      "Las determinísticas son impredecibles",
      "Las aleatorias son predecibles",
      "Las determinísticas se describen matemáticamente",
      "Las aleatorias no existen en telecomunicaciones"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa el espectro de frecuencia?",
    "options": [
      "La señal en el tiempo",
      "La distribución de energía en frecuencia",
      "La amplitud constante",
      "El nivel de ruido"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta convierte una señal del dominio del tiempo al dominio de la frecuencia?",
    "options": [
      "Transformada de Laplace",
      "Transformada de Fourier",
      "Transformada Z",
      "Derivada"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una ventaja de las señales digitales frente a las analógicas?",
    "options": [
      "Mayor susceptibilidad al ruido",
      "Menor flexibilidad",
      "Mayor inmunidad al ruido",
      "Menor facilidad de almacenamiento"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué forma de onda es típica en señales digitales?",
    "options": [
      "Sinusoidal",
      "Cuadrada",
      "Triangular",
      "Exponencial"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de señal es el ruido eléctrico?",
    "options": [
      "Determinística",
      "Aleatoria",
      "Periódica",
      "Digital"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la unidad del espectro de frecuencia?",
    "options": [
      "Segundos",
      "Hertz (Hz)",
      "Voltios",
      "Bits"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ocurre si una señal se muestrea por debajo de la frecuencia de Nyquist?",
    "options": [
      "Mejora la calidad",
      "Se produce aliasing",
      "Se reduce el ruido",
      "Se mantiene igual"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es un ejemplo de señal aperiódica?",
    "options": [
      "Onda sinusoidal",
      "Pulso único",
      "Señal AM",
      "Señal FM"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué aplicación tiene la Transformada de Fourier?",
    "options": [
      "Filtrado y análisis espectral",
      "Generación de ruido",
      "Codificación binaria",
      "Reducción de amplitud"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué es un canal de comunicación?",
    "options": [
      "El dispositivo que genera la señal",
      "El medio por el que viaja la señal",
      "El receptor",
      "El protocolo de transmisión"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál de los siguientes es un canal guiado?",
    "options": [
      "Radiofrecuencia",
      "Fibra óptica",
      "Microondas",
      "Infrarrojo"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una característica de los canales no guiados?",
    "options": [
      "Usan cables",
      "Propagan señales por el aire",
      "Son inmunes al ruido",
      "No requieren antenas"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué canal ofrece mayor ancho de banda?",
    "options": [
      "Par trenzado",
      "Fibra óptica",
      "Cable coaxial",
      "Radiofrecuencia"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué factor afecta la calidad de transmisión en un canal?",
    "options": [
      "Atenuación",
      "Codificación binaria",
      "Transformada de Fourier",
      "Periodicidad"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué es el ancho de banda?",
    "options": [
      "La potencia de la señal",
      "La capacidad del canal para transmitir datos",
      "El nivel de ruido",
      "La longitud del cable"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es un ejemplo de canal no guiado?",
    "options": [
      "Cable coaxial",
      "Microondas",
      "Fibra óptica",
      "Par trenzado"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué elemento convierte la información en señal adecuada para el canal?",
    "options": [
      "Fuente",
      "Transmisor",
      "Receptor",
      "Destino"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué elemento recupera la señal y la convierte en información?",
    "options": [
      "Fuente",
      "Transmisor",
      "Receptor",
      "Canal"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una desventaja de la radiofrecuencia?",
    "options": [
      "Alta velocidad",
      "Susceptibilidad a interferencias",
      "Bajo costo",
      "Gran alcance"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué canal se usa comúnmente en redes LAN?",
    "options": [
      "Par trenzado",
      "Microondas",
      "Fibra óptica",
      "Infrarrojo"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de canal se utiliza en enlaces punto a punto de 5 GHz?",
    "options": [
      "Guiado",
      "No guiado",
      "Fibra óptica",
      "Cable coaxial"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica indica la pérdida de potencia en un canal?",
    "options": [
      "Ruido",
      "Atenuación",
      "Interferencia",
      "Ancho de banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la estructura básica de un sistema de comunicación?",
    "options": [
      "Fuente, canal, destino",
      "Fuente, transmisor, canal, receptor, destino",
      "Transmisor, receptor, canal",
      "Fuente, receptor, canal"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué factor puede causar errores en la transmisión?",
    "options": [
      "Ruido",
      "Fibra óptica",
      "Transformada de Fourier",
      "Ancho de banda alto"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué es la modulación?",
    "options": [
      "Proceso para aumentar la potencia de la señal",
      "Proceso para alterar una señal portadora para transmitir información",
      "Proceso para convertir señales digitales en analógicas",
      "Proceso para eliminar ruido"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es un ejemplo de modulación AM?",
    "options": [
      "Radio FM",
      "Radio AM",
      "Wi-Fi",
      "Bluetooth"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué varía en FM?",
    "options": [
      "Amplitud",
      "Fase",
      "Frecuencia",
      "Potencia"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la ventaja principal de la modulación en banda pasante?",
    "options": [
      "Reduce el tamaño de la señal",
      "Permite transmisión a largas distancias",
      "Elimina el ruido completamente",
      "No necesita antenas"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica digital usa amplitud para representar bits?",
    "options": [
      "FSK",
      "ASK",
      "PSK",
      "QAM"
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué se usa la multiplexación?",
    "options": [
      "Para reducir la velocidad",
      "Para transmitir varias señales por un mismo medio",
      "Para aumentar el tamaño de la antena",
      "Para eliminar interferencias"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de multiplexación usa diferentes frecuencias?",
    "options": [
      "TDM",
      "WDM",
      "FDM",
      "CDM"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué significa WDM?",
    "options": [
      "Wireless Data Multiplexing",
      "Wavelength Division Multiplexing",
      "Wideband Data Management",
      "Wave Digital Modulation"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica asigna intervalos de tiempo?",
    "options": [
      "FDM",
      "TDM",
      "WDM",
      "CDM"
    ],
    "correct": 1
  },
  {
    "question": "¿Cómo viajan varias llamadas por una fibra óptica?",
    "options": [
      "Cada llamada en un cable distinto",
      "Por WDM y TDM",
      "Solo por TDM",
      "Solo por FDM"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué son las ondas electromagnéticas?",
    "options": [
      "Vibraciones mecánicas en el aire",
      "Perturbaciones que se propagan en el espacio sin medio físico",
      "Señales qu+e solo viajan por cables",
      "Ondas sonoras"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué mide la frecuencia?",
    "options": [
      "Longitud de onda",
      "Número de ciclos por segundo",
      "Velocidad de la luz",
      "Potencia de la señal"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la velocidad de la luz?",
    "options": [
      "3 × 10⁶ m/s",
      "3 × 10⁸ m/s",
      "3 × 10⁵ m/s",
      "3 × 10⁷ m/s"
    ],
    "correct": 1
  },
  {
    "question": "Si f = 100 MHz, ¿cuál es la longitud de onda?",
    "options": [
      "30 m",
      "3 m",
      "0.3 m",
      "300 m"
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué las antenas de radio son grandes?",
    "options": [
      "Porque la frecuencia es alta",
      "Porque la longitud de onda es grande",
      "Porque transmiten más potencia",
      "Porque son analógicas"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué estudia la propagación a larga escala?",
    "options": [
      "Cómo se genera la señal",
      "Cómo disminuye la potencia con la distancia",
      "Cómo se multiplexan las señales",
      "Cómo se modula la señal"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es Path Loss?",
    "options": [
      "Ganancia de señal",
      "Atenuación de la señal al propagarse",
      "Ruido en la señal",
      "Potencia transmitida"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué factor NO influye en la pérdida?",
    "options": [
      "Distancia",
      "Obstáculos",
      "Frecuencia",
      "Color de la antena"
    ],
    "correct": 3
  },
  {
    "question": "Fórmula del modelo logarítmico:",
    "options": [
      "PL = 10n log(d/d₀)",
      "PL = 32.44 + 20log(d) + 20log(f)",
      "PL = c/f",
      "PL = Ptx -- Prx"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué modelo se usa en espacio libre?",
    "options": [
      "Okumura-Hata",
      "Logarítmico",
      "PL = 32.44 + 20log(d) + 20log(f)",
      "Shannon"
    ],
    "correct": 2
  },
  {
    "question": "¿Dónde se aplica la propagación a larga escala?",
    "options": [
      "Diseño de redes celulares",
      "Pintura de antenas",
      "Fabricación de cables",
      "Codificación de datos"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué software es gratuito para simulación?",
    "options": [
      "Wireless InSite",
      "HTZ Communications",
      "Radio Mobile",
      "MATLAB"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué software permite simulación 3D avanzada?",
    "options": [
      "Radio Mobile",
      "Wireless InSite",
      "Excel",
      "NS2"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué modelo se adapta a entornos urbanos?",
    "options": [
      "Espacio libre",
      "Logarítmico",
      "Okumura-Hata",
      "Shannon"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué técnica digital es más robusta frente al ruido?",
    "options": [
      "ASK",
      "FSK",
      "AM",
      "FM"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué significa λ en telecomunicaciones?",
    "options": [
      "Frecuencia",
      "Longitud de onda",
      "Potencia",
      "Velocidad"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja tiene FM sobre AM?",
    "options": [
      "Menor inmunidad al ruido",
      "Mayor inmunidad al ruido",
      "Menor ancho de banda",
      "Más interferencias"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué pasa si no modulamos la voz?",
    "options": [
      "Antenas enormes",
      "Señal más clara",
      "Menos interferencias",
      "Más velocidad"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué analogía explica el espectro?",
    "options": [
      "Una cuerda vibrando",
      "Una autopista con carriles",
      "Una escalera",
      "Un río"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué factor afecta más la propagación indoor?",
    "options": [
      "La temperatura",
      "El tipo de cable",
      "Los materiales de construcción",
      "El color de las paredes"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué modelo considera variaciones aleatorias por obstáculos?",
    "options": [
      "Espacio libre",
      "Log-normal de sombra",
      "ITU Indoor",
      "COST 231"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué fenómeno ocurre cuando la señal llega por varios caminos?",
    "options": [
      "Atenuación",
      "Multipath",
      "Difusión",
      "Refracción"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta permite medir la intensidad de señal WiFi?",
    "options": [
      "Photoshop",
      "Excel",
      "Wifi Analyzer",
      "VLC"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué banda de fibra óptica es más usada en DWDM?",
    "options": [
      "Banda O",
      "Banda C",
      "Banda S",
      "Banda E"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de fibra óptica se usa para largas distancias?",
    "options": [
      "Monomodo",
      "Multimodo",
      "Coaxial",
      "Par trenzado"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué índice de refracción debe tener el núcleo para reflexión total interna?",
    "options": [
      "Menor que el revestimiento",
      "Igual al revestimiento",
      "Mayor que el revestimiento",
      "No importa"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ocurre si el ángulo de incidencia es menor al ángulo crítico?",
    "options": [
      "Reflexión total",
      "Refracción",
      "Absorción",
      "Difracción"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de fibra tiene núcleo más grande?",
    "options": [
      "Monomodo",
      "Trenzado",
      "Coaxial",
      "Multimodo"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué modelo es ideal para espacios sin obstáculos?",
    "options": [
      "COST 231",
      "Espacio libre",
      "Shadowing",
      "ITU Indoor"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué banda tiene longitud de onda entre 1530--1565 nm?",
    "options": [
      "Banda C",
      "Banda O",
      "Banda L",
      "Banda S"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué herramienta profesional genera mapas de calor WiFi?",
    "options": [
      "Ekahau",
      "Word",
      "VLC",
      "AutoCAD"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué tipo de fibra se usa en redes LAN?",
    "options": [
      "Monomodo",
      "Multimodo",
      "Coaxial",
      "Satelital"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué fenómeno permite que la luz se mantenga dentro de la fibra?",
    "options": [
      "Refracción",
      "Absorción",
      "Difracción",
      "Reflexión total interna"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué banda se usa para ampliar capacidad en DWDM?",
    "options": [
      "Banda O",
      "Banda E",
      "Banda S",
      "Banda L"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué tipo de red conecta edificios en una zona geográfica pequeña?",
    "options": [
      "LAN",
      "MAN",
      "WAN",
      "PAN"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de comunicación usa dos fibras para TX y RX?",
    "options": [
      "Half-duplex",
      "Full-dúplex",
      "Simplex",
      "Broadcast"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué afecta más la señal en interiores?",
    "options": [
      "Luz solar",
      "Humedad",
      "Muebles y objetos",
      "Altura del techo"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué modelo considera número de paredes y distancia?",
    "options": [
      "COST 231",
      "Shadowing",
      "ITU Indoor",
      "Espacio libre"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué banda tiene menor uso en redes ópticas?",
    "options": [
      "Banda C",
      "Banda S",
      "Banda L",
      "Banda E"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué parámetro se mide en dBm?",
    "options": [
      "Latencia",
      "Intensidad de señal",
      "Velocidad",
      "Frecuencia"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de fibra tiene menor dispersión?",
    "options": [
      "Multimodo",
      "Monomodo",
      "Coaxial",
      "Trenzado"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta permite ver interferencias en WiFi?",
    "options": [
      "Net Spot",
      "Excel",
      "VLC",
      "AutoCAD"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué ventaja tiene usar dos fibras en redes cortas?",
    "options": [
      "Mayor complejidad",
      "Menor velocidad",
      "Mayor costo",
      "Menor latencia"
    ],
    "correct": 3
  },
  {
    "question": "¿Qué organismo publica las recomendaciones técnicas para fibra óptica, como la Serie G?",
    "options": [
      "IEEE",
      "UIT-T",
      "ISO",
      "ANSI"
    ],
    "correct": 1
  },
  {
    "question": "La recomendación UIT-T G.652.D se caracteriza por:",
    "options": [
      "Alta sensibilidad a curvaturas",
      "Eliminación del \"water peak\"",
      "Ser multimodo",
      "Operar solo en 850 nm"
    ],
    "correct": 1
  },
  {
    "question": "La fibra G.655 está diseñada principalmente para:",
    "options": [
      "Enlaces FTTH",
      "Redes LAN",
      "Sistemas DWDM de larga distancia",
      "Conexiones en interiores"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el radio mínimo de curvatura de la fibra G.657.A2?",
    "options": [
      "30 mm",
      "20 mm",
      "10 mm",
      "7.5 mm"
    ],
    "correct": 3
  },
  {
    "question": "¿Cuál es la atenuación típica a 1550 nm en fibra G.652?",
    "options": [
      "0.20 dB/km",
      "0.50 dB/km",
      "dB/km",
      "0.75 dB/km"
    ],
    "correct": 0
  },
  {
    "question": "La fibra más utilizada en instalaciones FTTH por resistencia a curvaturas es:",
    "options": [
      "G.652",
      "G.654",
      "G.657",
      "G.653"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué parámetro describe variaciones por polarización que afectan velocidades >10 Gbps?",
    "options": [
      "Atenuación",
      "PMD",
      "Dispersión cromática",
      "Ruido térmico"
    ],
    "correct": 1
  },
  {
    "question": "En Chile, las redes de backbone usan principalmente:",
    "options": [
      "G.657",
      "G.645",
      "G.652 y G.655",
      "OM4"
    ],
    "correct": 2
  },
  {
    "question": "Los empalmes mecánicos se caracterizan por:",
    "options": [
      "Usar arco eléctrico",
      "Requerir fusionadora",
      "Usar gel de índice coincidente",
      "Pérdidas <0.05 dB"
    ],
    "correct": 2
  },
  {
    "question": "Pérdida típica de un empalme mecánico:",
    "options": [
      "dB",
      "0.3--0.5 dB",
      "dB",
      "2 dB"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de empalme ofrece mayor durabilidad?",
    "options": [
      "Mecánico",
      "Por fusión",
      "Por reflexión",
      "Por presión"
    ],
    "correct": 1
  },
  {
    "question": "Para lograr alineación por núcleo se usa:",
    "options": [
      "Peladora mecánica",
      "Alcohol isopropílico",
      "Fusionadora con core alignment",
      "Gel dieléctrico"
    ],
    "correct": 2
  },
  {
    "question": "Pérdida típica en empalmes por fusión:",
    "options": [
      "<0.1 dB",
      "0.3 dB",
      "1 dB",
      "0.8 dB"
    ],
    "correct": 0
  },
  {
    "question": "Un conector SC/APC fusionado se caracteriza por:",
    "options": [
      "Alta reflexión óptica",
      "Baja reflexión (< --60 dB)",
      "Uso exclusivo en LAN",
      "Ser multimodo"
    ],
    "correct": 1
  },
  {
    "question": "En GPON, la tecnología utilizada para multiplexación es:",
    "options": [
      "OFDM",
      "TDM",
      "CDMA",
      "MPLS"
    ],
    "correct": 1
  },
  {
    "question": "Un splitter óptico sirve para:",
    "options": [
      "Aumentar la potencia óptica",
      "Dividir la señal en varias ramas",
      "Eliminar interferencia",
      "Comprimir la señal"
    ],
    "correct": 1
  },
  {
    "question": "Velocidad aguas arriba en GPON:",
    "options": [
      "5 Gbps",
      "1.25 Gbps",
      "2.5 Gbps",
      "155 Mbps"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la latencia típica de LTE?",
    "options": [
      "100 ms",
      "50 ms",
      "10 ms",
      "1 ms"
    ],
    "correct": 2
  },
  {
    "question": "LTE Cat 4 ofrece velocidades aproximadas de:",
    "options": [
      "50/10 Mbps",
      "150/50 Mbps",
      "300/300 Mbps",
      "1 Gbps"
    ],
    "correct": 1
  },
  {
    "question": "La tecnología VoLTE se basa en:",
    "options": [
      "IMS",
      "MPLS",
      "CDMA",
      "Metro-Ethernet"
    ],
    "correct": 0
  },
  {
    "question": "Frente a una situación profesional donde existen varias alternativas de solución, el primer paso para una toma de decisiones adecuada es:",
    "options": [
      "Implementar la alternativa de menor costo.",
      "Analizar el problema identificando causas y restricciones.",
      "Consultar experiencias previas sin mayor análisis.",
      "Seleccionar la opción más rápida de ejecutar."
    ],
    "correct": 1
  },
  {
    "question": "Cuando los resultados obtenidos difieren de los esperados en un proceso profesional, una acción coherente con el pensamiento crítico es:",
    "options": [
      "Mantener el procedimiento para no alterar la planificación.",
      "Justificar los resultados sin revisar el método aplicado.",
      "Repetir el proceso esperando mejores resultados.",
      "Evaluar el procedimiento y ajustar las variables involucradas."
    ],
    "correct": 3
  },
  {
    "question": "La resolución efectiva de problemas en el ámbito profesional se evidencia cuando el profesional:",
    "options": [
      "Aplica soluciones estándar sin considerar el contexto.",
      "Evita decisiones complejas delegándolas a terceros.",
      "Selecciona alternativas basadas en análisis y evidencia.",
      "Prioriza la intuición sobre la información disponible."
    ],
    "correct": 2
  },
  {
    "question": "Un indicador clave del pensamiento crítico en la toma de decisiones es:",
    "options": [
      "Actuar con rapidez sin cuestionar la información disponible.",
      "Reconocer y evaluar los sesgos personales y de grupo.",
      "Seguir siempre el consejo de la mayoría.",
      "Evitar consultar a otros para mantener la autonomía."
    ],
    "correct": 1
  },
  {
    "question": "Al enfrentar un problema complejo, la etapa de \"definir el problema\" es crucial porque:",
    "options": [
      "Permite saltar directamente a la búsqueda de soluciones.",
      "Asegura que se comprende la naturaleza real del asunto antes de actuar.",
      "Reduce el tiempo total del proceso de resolución.",
      "Limita las opciones a las más familiares."
    ],
    "correct": 1
  },
  {
    "question": "La evaluación de riesgos y beneficios de cada alternativa en un proceso de decisión sirve principalmente para:",
    "options": [
      "Justificar la elección de la opción más popular.",
      "Minimizar el esfuerzo requerido para la implementación.",
      "Tomar una decisión más fundamentada y responsable.",
      "Delegar la responsabilidad final a un superior."
    ],
    "correct": 2
  },
  {
    "question": "La capacidad de \"descomponer\" un problema complejo en partes más manejables facilita:",
    "options": [
      "Ignorar los aspectos menos relevantes.",
      "Un análisis más profundo y sistemático de cada componente.",
      "La aplicación de una solución única y general.",
      "Evitar la necesidad de priorizar acciones."
    ],
    "correct": 1
  },
  {
    "question": "En un entorno cambiante, el pensamiento crítico implica:",
    "options": [
      "Adherirse estrictamente al plan original.",
      "Revisar y adaptar las estrategias con base en nueva información.",
      "Esperar a que otros decidan el nuevo rumbo.",
      "Minimizar la recopilación de datos para no confundirse."
    ],
    "correct": 1
  },
  {
    "question": "La retroalimentación recibida tras implementar una solución debe utilizarse para:",
    "options": [
      "Defender la decisión inicial contra cualquier crítica.",
      "Aprender y mejorar procesos futuros.",
      "Asignar culpas si los resultados no son óptimos.",
      "Limitar la comunicación sobre los resultados."
    ],
    "correct": 1
  },
  {
    "question": "Un proyecto profesional demuestra responsabilidad social cuando:",
    "options": [
      "Considera los impactos de sus acciones en la comunidad.",
      "Maximiza la eficiencia económica del proceso.",
      "Cumple exclusivamente con los plazos establecidos.",
      "Reduce costos sin evaluar consecuencias externas."
    ],
    "correct": 0
  },
  {
    "question": "Desde una perspectiva ética, un profesional debe actuar principalmente bajo el principio de:",
    "options": [
      "Beneficio personal.",
      "Transparencia y honestidad en sus decisiones.",
      "Competitividad frente a otros profesionales.",
      "Cumplimiento de objetivos institucionales."
    ],
    "correct": 1
  },
  {
    "question": "La ética profesional se ve comprometida cuando el profesional:",
    "options": [
      "Informa oportunamente sobre riesgos del proyecto.",
      "Evalúa las consecuencias de sus decisiones.",
      "Ajusta procedimientos para mejorar resultados.",
      "Oculta información relevante para evitar conflictos."
    ],
    "correct": 3
  },
  {
    "question": "El concepto de \"sostenibilidad\" en la práctica profesional está estrechamente relacionado con:",
    "options": [
      "Obtener ganancias a corto plazo.",
      "Tomar decisiones que equilibren el progreso económico, social y ambiental.",
      "Reducir la calidad para abaratar costos.",
      "Cumplir solo con los requisitos legales mínimos."
    ],
    "correct": 1
  },
  {
    "question": "Ante un conflicto de interés, la conducta ética apropiada es:",
    "options": [
      "No revelarlo y proceder como si no existiera.",
      "Declararlo abiertamente y abstenerse de participar en la decisión afectada.",
      "Decidir rápidamente para que el conflicto no se descubra.",
      "Delegar la decisión a un subordinado."
    ],
    "correct": 1
  },
  {
    "question": "La responsabilidad social de una organización va más allá de lo legal e incluye:",
    "options": [
      "Solo las acciones que generan publicidad positiva.",
      "Un compromiso voluntario con el bienestar de sus stakeholders y la sociedad.",
      "Evitar cualquier actividad que no genere utilidad directa.",
      "Cumplir exclusivamente con las demandas de los accionistas."
    ],
    "correct": 1
  },
  {
    "question": "Un profesional actúa con integridad cuando:",
    "options": [
      "Sus acciones privadas son coherentes con sus valores profesionales públicos.",
      "Prioriza sus ambiciones personales por encima de todo.",
      "Sigue órdenes sin cuestionar su moralidad.",
      "Adapta sus principios según la conveniencia del momento."
    ],
    "correct": 0
  },
  {
    "question": "El \"debido proceso\" en la investigación de una falta ética implica:",
    "options": [
      "Actuar con secrecía para proteger la imagen de la organización.",
      "Juzgar con base en rumores o suposiciones.",
      "Garantizar el derecho a la defensa y un examen imparcial de los hechos.",
      "Aplicar el castigo máximo como ejemplo disuasorio."
    ],
    "correct": 2
  },
  {
    "question": "La confidencialidad de la información en el trabajo es un deber ético que:",
    "options": [
      "Puede violarse si la información es útil para otros fines personales.",
      "Solo aplica durante el horario laboral.",
      "Debe mantenerse incluso después de finalizada la relación laboral, salvo excepciones legales.",
      "Es responsabilidad exclusiva del departamento de sistemas."
    ],
    "correct": 2
  },
  {
    "question": "La innovación en el ejercicio profesional se manifiesta cuando el profesional:",
    "options": [
      "Reproduce métodos tradicionales sin modificaciones.",
      "Aplica soluciones nuevas que mejoran procesos existentes.",
      "Evita proponer cambios para reducir riesgos.",
      "Sigue estrictamente procedimientos establecidos."
    ],
    "correct": 1
  },
  {
    "question": "La creatividad profesional es clave porque permite:",
    "options": [
      "Resolver problemas mediante enfoques alternativos.",
      "Cumplir instrucciones sin variaciones.",
      "Mantener procesos sin cambios.",
      "Reducir la necesidad de análisis crítico."
    ],
    "correct": 0
  },
  {
    "question": "Un entorno que favorece la innovación se caracteriza por:",
    "options": [
      "Limitar la generación de ideas a un solo enfoque.",
      "Priorizar únicamente soluciones ya probadas.",
      "Fomentar la experimentación y el análisis de alternativas.",
      "Evitar errores mediante controles rígidos."
    ],
    "correct": 2
  },
  {
    "question": "El \"pensamiento divergente\" es fundamental para la creatividad porque:",
    "options": [
      "Busca la única respuesta correcta a un problema.",
      "Genera múltiples ideas, posibilidades y soluciones.",
      "Se enfoca en criticar las ideas de otros.",
      "Sigue un camino lógico y lineal predefinido."
    ],
    "correct": 1
  },
  {
    "question": "Una barrera común para la innovación en las organizaciones es:",
    "options": [
      "La tolerancia al fracaso como parte del aprendizaje.",
      "La cultura del \"siempre se ha hecho así\".",
      "La asignación de recursos para investigación y desarrollo.",
      "La diversidad de perspectivas en los equipos."
    ],
    "correct": 1
  },
  {
    "question": "La fase de \"prototipado\" en un proceso de innovación es útil porque:",
    "options": [
      "Garantiza el éxito final del producto o servicio.",
      "Permite probar y refinar ideas de manera tangible antes de una inversión mayor.",
      "Evita la necesidad de recibir retroalimentación de usuarios.",
      "Es un trámite administrativo sin valor real."
    ],
    "correct": 1
  },
  {
    "question": "La creatividad aplicada a la resolución de problemas a menudo surge de:",
    "options": [
      "Trabajar siempre de forma individual.",
      "La combinación de conocimientos de diferentes disciplinas o experiencias.",
      "Evitar consultar fuentes de información externas.",
      "Concentrarse únicamente en los aspectos técnicos."
    ],
    "correct": 1
  },
  {
    "question": "Para mantener una mentalidad innovadora, es recomendable que el profesional:",
    "options": [
      "Evite capacitarse en áreas fuera de su especialidad.",
      "Cuestione periódicamente los supuestos y procesos establecidos.",
      "Espere a que la organización le solicite explícitamente ideas nuevas.",
      "Copie las mejores prácticas de la competencia sin adaptación."
    ],
    "correct": 1
  },
  {
    "question": "La innovación incremental se refiere a:",
    "options": [
      "Cambios radicales que crean nuevos mercados.",
      "Pequeñas mejoras continuas a productos, servicios o procesos existentes.",
      "Ideas revolucionarias que surgen exclusivamente de la investigación básica.",
      "La adopción pasiva de tecnologías desarrolladas por otros."
    ],
    "correct": 1
  },
  {
    "question": "La comunicación efectiva en el ámbito profesional implica principalmente:",
    "options": [
      "Utilizar lenguaje técnico especializado en todo contexto.",
      "Transmitir información de forma clara y adecuada al receptor.",
      "Priorizar la cantidad de información presentada.",
      "Evitar retroalimentación para no generar confusión."
    ],
    "correct": 1
  },
  {
    "question": "Al presentar información técnica a una audiencia no especializada, es recomendable:",
    "options": [
      "Omitir detalles para acortar la presentación.",
      "Utilizar terminología compleja para demostinar dominio.",
      "Leer textualmente el informe elaborado.",
      "Adaptar el lenguaje y emplear ejemplos comprensibles."
    ],
    "correct": 3
  },
  {
    "question": "La escucha activa contribuye a la comunicación profesional porque:",
    "options": [
      "Permite responder sin analizar el mensaje.",
      "Facilita imponer criterios personales.",
      "Ayuda a comprender el mensaje y responder adecuadamente.",
      "Reduce la necesidad de interacción."
    ],
    "correct": 2
  },
  {
    "question": "La comunicación asertiva se distingue por:",
    "options": [
      "Expresar opiniones y necesidades de manera clara y respetuosa, sin agresividad ni pasividad.",
      "Aceptar todas las peticiones de los demás para evitar conflictos.",
      "Imponer el propio punto de vista sin considerar a los otros.",
      "Utilizar un tono ambiguo para no comprometerse."
    ],
    "correct": 0
  },
  {
    "question": "En una comunicación escrita formal (como un informe o correo electrónico profesional), es esencial:",
    "options": [
      "Usar un estilo coloquial y abreviaturas para agilizar.",
      "Ser conciso, estructurado y cuidar la ortografía y gramática.",
      "Incluir toda la información disponible, aunque sea irrelevante.",
      "Evitar un saludo o despedida para ser más directo."
    ],
    "correct": 1
  },
  {
    "question": "La retroalimentación (feedback) constructiva debe ser:",
    "options": [
      "Genérica y elogiosa para mantener la motivación.",
      "Específica, centrada en el comportamiento y orientada a la mejora.",
      "Reservada solo para situaciones de bajo desempeño.",
      "Dada siempre en público para que sirva de ejemplo."
    ],
    "correct": 1
  },
  {
    "question": "Un obstáculo frecuente para la comunicación efectiva en equipos multiculturales es:",
    "options": [
      "La existencia de diferentes niveles de experiencia.",
      "Las diferencias en normas de comunicación no verbal, contextos culturales o estilos lingüísticos.",
      "El uso de un idioma común.",
      "La claridad de los objetivos del proyecto."
    ],
    "correct": 1
  },
  {
    "question": "La comunicación no verbal (gestos, postura, tono de voz) es importante porque:",
    "options": [
      "Puede contradecir o reforzar el mensaje verbal.",
      "Es irrelevante si el mensaje oral es claro.",
      "Solo importa en presentaciones ante grandes audiencias.",
      "Debe ser idéntica en todas las culturas."
    ],
    "correct": 0
  },
  {
    "question": "Al comunicar malas noticias o un error en el trabajo, el enfoque más profesional es:",
    "options": [
      "Ocultar la información para evitar problemas.",
      "Informar con prontitud, asumir responsabilidad y proponer soluciones.",
      "Esperar a que alguien más descubra el problema.",
      "Atribuir la responsabilidad a factores externos o a otros colegas."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el propósito fundamental de la técnica \"Dual Stack\" en la transición a IPv6?",
    "options": [
      "Eliminar por completo el uso de direcciones IPv4 de forma inmediata.",
      "Permitir que un dispositivo procese simultáneamente tráfico IPv4 e IPv6.",
      "Convertir automáticamente direcciones MAC en direcciones IPv6 globales.",
      "Reducir el ancho de banda necesario para las tablas de enrutamiento."
    ],
    "correct": 1
  },
  {
    "question": "En el modelo jerárquico de Cisco, ¿cuál es la función principal de la Capa de Núcleo (Core)?",
    "options": [
      "Aplicar listas de control de acceso (ACLs) detalladas por usuario.",
      "Proveer una conmutación de paquetes de alta velocidad y alta disponibilidad.",
      "Conectar directamente las estaciones de trabajo de los estudiantes.",
      "Realizar la compresión de datos para enlaces WAN de baja velocidad."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica define a la fibra óptica G.657 utilizada frecuentemente en instalaciones FTTH?",
    "options": [
      "Su incapacidad para operar en la banda C de 1550 nm.",
      "Su alta resistencia a las pérdidas por curvaturas en espacios reducidos.",
      "Que solo puede ser utilizada en entornos de backbone submarino.",
      "Que requiere obligatoriamente empalmes mecánicos en lugar de fusión."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro de calidad de servicio (QoS) mide la variación del retardo en la llegada de paquetes?",
    "options": [
      "Latencia.",
      "Ancho de banda.",
      "Jitter (Varianza del retardo).",
      "Throughput."
    ],
    "correct": 2
  },
  {
    "question": "Desde una perspectiva ética, ¿cómo debe actuar un profesional ante un conflicto de intereses declarado?",
    "options": [
      "Ocultar el conflicto si este no afecta económicamente a la empresa.",
      "Abstenerse de participar en la toma de decisiones afectada por dicho conflicto.",
      "Delegar la decisión en un subordinado sin informarle de la situación.",
      "Proceder normalmente siempre que la decisión sea técnica."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica permite a la tecnología MIMO aumentar la tasa de transferencia de datos?",
    "options": [
      "La eliminación del ruido térmico mediante filtros pasivos.",
      "El uso de múltiples flujos de datos espaciales transmitidos simultáneamente.",
      "La reducción de la frecuencia portadora para evitar obstáculos.",
      "El uso exclusivo de modulación de amplitud (ASK)."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el rango de direcciones IP privadas de Clase B según la RFC 1918?",
    "options": [
      "10.0.0.0 a 10.255.255.255.",
      "172.16.0.0 a 172.31.255.255.",
      "192.168.0.0 a 192.168.255.255.",
      "169.254.0.0 a 169.254.255.255."
    ],
    "correct": 1
  },
  {
    "question": "En el diseño de filtros, ¿qué tipo de respuesta ofrece un retardo de grupo más plano y constante?",
    "options": [
      "Filtro Butterworth.",
      "Filtro Chebyshev Tipo I.",
      "Filtro de Bessel.",
      "Filtro Elíptico."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué comando de Cisco IOS permite visualizar el estado de las interfaces y sus direcciones IP de forma resumida?",
    "options": [
      "show running-config.",
      "show interfaces status.",
      "show ip interface brief.",
      "show ip route summary."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la principal ventaja de la modulación QPSK frente a BPSK?",
    "options": [
      "Requiere una potencia de transmisión mucho menor.",
      "Duplica la eficiencia espectral al transmitir 2 bits por símbolo.",
      "Es inmune a cualquier tipo de interferencia de fase.",
      "No requiere sincronización en el receptor."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se utiliza para evitar bucles en redes conmutadas con enlaces redundantes?",
    "options": [
      "VTP (VLAN Trunking Protocol).",
      "STP (Spanning Tree Protocol).",
      "OSPF (Open Shortest Path First).",
      "RIP (Routing Information Protocol)."
    ],
    "correct": 1
  },
  {
    "question": "En una configuración de switch, ¿qué significa que un puerto esté en modo \"Trunk\"?",
    "options": [
      "Que solo puede transportar tráfico de una única VLAN.",
      "Que puede transportar tráfico de múltiples VLANs a través de un solo enlace.",
      "Que el puerto está desactivado por seguridad.",
      "Que el puerto solo permite conexiones de servidores."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la máscara de subred por defecto para una dirección IP de Clase A?",
    "options": [
      "255.255.255.0.",
      "255.255.0.0.",
      "255.0.0.0.",
      "255.255.255.252."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué organización es responsable de la asignación de direcciones IP en la región de América Latina y el Caribe?",
    "options": [
      "ARIN.",
      "RIPE NCC.",
      "LACNIC.",
      "APNIC."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué componente de red se encarga de traducir nombres de dominio (como www.uteg.edu.ec) en direcciones IP?",
    "options": [
      "DHCP.",
      "ARP.",
      "DNS.",
      "HTTP."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué fenómeno físico permite que la luz se propague a través del núcleo de la fibra óptica?",
    "options": [
      "Refracción parcial.",
      "Reflexión total interna.",
      "Dispersión cromática.",
      "Interferencia constructiva."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función de un empalme por fusión en una red de fibra?",
    "options": [
      "Unir dos fibras de forma temporal mediante gel.",
      "Unir permanentemente dos hilos de fibra mediante un arco eléctrico.",
      "Dividir la potencia de una señal en dos caminos.",
      "Cambiar la longitud de onda de la señal transmitida."
    ],
    "correct": 1
  },
  {
    "question": "En sistemas DWDM, ¿qué banda de frecuencia se utiliza predominantemente debido a su baja atenuación?",
    "options": [
      "Banda O (Original).",
      "Banda E (Extendida).",
      "Banda C (Convencional: 1530-1565 nm).",
      "Banda S (Corta)."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué define el ancho de banda de un canal de comunicación?",
    "options": [
      "El color del medio de transmisión.",
      "La diferencia entre la frecuencia máxima y mínima que el canal puede transmitir.",
      "La longitud física del cable en metros.",
      "El número de usuarios conectados simultáneamente."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece el uso de la modulación 64-QAM frente a 16-QAM?",
    "options": [
      "Mayor robustez frente al ruido.",
      "Mayor velocidad de transmisión al enviar 6 bits por símbolo.",
      "Menor complejidad en el receptor.",
      "No requiere el uso de filtros de coseno elevado."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué implica la \"Responsabilidad Social\" en el ejercicio de la ingeniería?",
    "options": [
      "Cumplir únicamente con las leyes locales vigentes.",
      "Evaluar y minimizar los impactos negativos de los proyectos en la comunidad y el ambiente.",
      "Priorizar siempre el beneficio económico del empleador.",
      "Finalizar los proyectos en el menor tiempo posible."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es una característica del pensamiento creativo aplicado a la ingeniería?",
    "options": [
      "Seguir estrictamente procesos tradicionales sin cambios.",
      "Resolver problemas mediante enfoques alternativos y nuevas combinaciones de conocimientos.",
      "Evitar el análisis crítico para ganar velocidad.",
      "Ignorar las restricciones técnicas de un problema."
    ],
    "correct": 1
  },
  {
    "question": "El principio de \"Honestidad\" en un informe técnico obliga al profesional a:",
    "options": [
      "Omitir los datos que no favorecen la conclusión esperada.",
      "Presentar la información de forma veraz, incluyendo fallos y limitaciones.",
      "Exagerar los beneficios para asegurar la inversión.",
      "Atribuirse el trabajo de otros colegas como propio."
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué es importante la \"Escucha Activa\" en la gestión de proyectos de ingeniería?",
    "options": [
      "Para imponer el criterio técnico sin discusión.",
      "Para comprender las necesidades reales del usuario y responder adecuadamente.",
      "Para reducir el tiempo de las reuniones de equipo.",
      "Para identificar fallos y asignar culpas rápidamente."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué constituye una falta ética de \"Confidencialidad\"?",
    "options": [
      "Compartir información técnica pública de la universidad.",
      "Revelar datos sensibles de un cliente sin su consentimiento previo.",
      "Consultar manuales técnicos disponibles en internet.",
      "Informar a la gerencia sobre riesgos de seguridad detectados."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza en un router Cisco para definir un vecino BGP y especificar su Sistema Autónomo (ASN)?",
    "options": [
      "A. neighbor [IP] remote-as [ASN]",
      "B. set neighbor [IP] as-number [ASN]",
      "C. bgp neighbor [IP] as [ASN]",
      "D. route neighbor [IP] asn [ASN]"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué permite a una organización gestionar sus rutas de forma independiente en Internet?",
    "options": [
      "A. Usar únicamente direcciones IP privadas.",
      "B. Contar con un Número de Sistema Autónomo (ASN) propio.",
      "C. Implementar el protocolo DHCP en todos sus nodos.",
      "D. Utilizar cables de fibra óptica monomodo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué documento es esencial presentar a LACNIC para justificar una solicitud de bloques de direcciones IP?",
    "options": [
      "A. El manual de usuario de los routers instalados.",
      "B. Un plan de crecimiento detallado y la descripción de servicios ofrecidos.",
      "C. Una factura de compra de los servidores físicos.",
      "D. El contrato de arrendamiento de las oficinas administrativas."
    ],
    "correct": 1
  },
  {
    "question": "En el sistema DNS, ¿qué tipo de registro se utiliza específicamente para mapear un nombre de dominio a una dirección IPv6?",
    "options": [
      "A. Registro A.",
      "B. Registro MX.",
      "C. Registro AAAA.",
      "D. Registro PTR."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una desventaja técnica de implementar la técnica de \"Dual Stack\"?",
    "options": [
      "A. No permite el uso de aplicaciones de videoconferencia.",
      "B. Requiere una doble planificación de seguridad y gestión de recursos en la red.",
      "C. Elimina automáticamente la compatibilidad con redes Wi-Fi.",
      "D. Obliga a los usuarios a cambiar sus tarjetas de red físicas."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica distingue a un filtro de Bessel en comparación con otros tipos de filtros?",
    "options": [
      "A. Tiene una pendiente de atenuación extremadamente brusca.",
      "B. Presenta un rizado considerable en la banda de paso.",
      "C. Ofrece un retardo de grupo plano, preservando la forma de la onda en el tiempo."
    ],
    "correct": 2
  },
  {
    "question": "D. Utiliza ceros en su función de transferencia para maximizar el rechazo. 632. En el análisis de filtros con parámetros S, ¿qué indica el parámetro S11?",
    "options": [
      "A. Las pérdidas de inserción de la señal.",
      "B. El nivel de adaptación o pérdidas de retorno en la entrada.",
      "C. La ganancia total del sistema de filtrado.",
      "D. El tiempo que tarda la señal en atravesar el filtro."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro presenta rizado únicamente en la banda de rechazo (stopband)?",
    "options": [
      "A. Butterworth.",
      "B. Chebyshev Tipo I.",
      "C. Chebyshev Tipo II.",
      "D. Elíptico."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué parámetro se debe calcular para determinar la complejidad física y el número de componentes de un filtro?",
    "options": [
      "A. La frecuencia de corte.",
      "B. El orden del filtro.",
      "C. El rizado en la banda de paso.",
      "D. El retardo de fase."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la principal ventaja de los filtros digitales frente a los filtros basados en componentes LC?",
    "options": [
      "A. Soportan potencias mucho más altas en transmisión de radio.",
      "B. Permiten una re-sintonización y ajuste mediante software sin cambiar el hardware.",
      "C. No requieren energía eléctrica para funcionar.",
      "D. Tienen un ancho de banda físicamente ilimitado."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología móvil permite realizar llamadas de voz sobre la infraestructura de datos LTE?",
    "options": [
      "A. VoLTE (basada en el subsistema IMS).",
      "B. GSM convencional.",
      "C. Multiplexación por división de código (CDMA).",
      "D. Enrutamiento estático simple."
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es la velocidad típica de transmisión \"aguas arriba\" (upstream) en un estándar GPON convencional?",
    "options": [
      "A. 2.5 Gbps.",
      "B. 1.25 Gbps.",
      "C. 10 Gbps.",
      "D. 100 Mbps."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de fibra óptica es la más recomendada para cableado interno en edificios (FTTH) debido a su tolerancia a dobleces?",
    "options": [
      "A. G.652.",
      "B. G.655.",
      "C. G.657.",
      "D. OM4."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la atenuación típica de una fibra óptica estándar operando en la ventana de 1550 nm?",
    "options": [
      "A. 0.20 dB/km.",
      "B. 0.50 dB/km.",
      "C. 1.0 dB/km.",
      "D. 3.0 dB/km."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué dispositivo se utiliza en una red pasiva (PON) para dividir una señal óptica hacia 32 o 64 usuarios diferentes?",
    "options": [
      "A. Un switch de capa 3.",
      "B. Un splitter óptico.",
      "C. Un router BGP.",
      "D. Un amplificador de fibra dopada con erbio (EDFA)."
    ],
    "correct": 1
  },
  {
    "question": "Ante un problema técnico complejo, ¿cuál es el primer paso recomendado para una toma de decisiones adecuada?",
    "options": [
      "A. Implementar la solución más barata inmediatamente.",
      "B. Analizar el problema identificando sus causas raíz y restricciones.",
      "C. Consultar experiencias previas sin realizar nuevos análisis.",
      "D. Ignorar el problema si no afecta la facturación actual."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué acción es coherente con el pensamiento crítico cuando los resultados de una prueba de red no son los esperados?",
    "options": [
      "A. Repetir el proceso sin cambios esperando que funcione.",
      "B. Evaluar el procedimiento y ajustar las variables involucradas metódicamente.",
      "C. Ocultar los resultados para no alterar el cronograma del proyecto.",
      "D. Culpar directamente al fabricante del hardware."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta de diseño permite probar y refinar ideas de forma tangible antes de realizar una inversión mayor?",
    "options": [
      "A. El prototipado.",
      "B. La auditoría de cuentas.",
      "C. El despido de personal no creativo.",
      "D. La eliminación de las políticas de seguridad."
    ],
    "correct": 0
  },
  {
    "question": "En el ámbito profesional, ¿qué significa actuar con \"Integridad\"?",
    "options": [
      "A. Adaptar los principios personales según la conveniencia del momento.",
      "B. Mantener coherencia entre los valores profesionales y las acciones realizadas.",
      "C. Seguir órdenes superiores incluso si son moralmente cuestionables.",
      "D. Priorizar la ambición personal por encima de las normas técnicas."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el enfoque más profesional al comunicar que se ha cometido un error técnico grave en un proyecto?",
    "options": [
      "A. Atribuir la responsabilidad a factores externos o colegas.",
      "B. Informar con prontitud, asumir la responsabilidad y proponer soluciones.",
      "C. Esperar a que un tercero descubra el error.",
      "D. Minimizar la importancia del error ante los directivos."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ataque de red consiste en inundar la tabla de direcciones de un switch con MACs falsas?",
    "options": [
      "A. Inundación de MAC (MAC Flooding).",
      "B. Escaneo de puertos TCP.",
      "C. Envenenamiento de caché DNS.",
      "D. Fragmentación de paquetes IP."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué sistema permite centralizar, correlacionar y analizar los eventos de seguridad de toda una infraestructura de red?",
    "options": [
      "A. SIEM (Security Information and Event Management).",
      "B. IDS (Intrusion Detection System).",
      "C. NAC (Network Access Control).",
      "D. Servidor DHCP."
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es el objetivo principal de los ataques de \"Snooping\"?",
    "options": [
      "A. Modificar el contenido de los archivos en tránsito.",
      "B. Escuchar y descargar datos confidenciales para su uso posterior.",
      "C. Saturan el ancho de banda del canal con tráfico basura.",
      "D. Reiniciar los routers de forma remota."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo es fundamental para la operación de redes convergentes que integran voz, video y datos?",
    "options": [
      "A. HTTP.",
      "B. SMTP.",
      "C. IP (Protocolo de Internet).",
      "D. FTP."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué componente de la arquitectura Cisco Borderless permite conectividad segura desde cualquier lugar y dispositivo?",
    "options": [
      "A. El uso exclusivo de switches fijos.",
      "B. La implementación de una infraestructura jerárquica y segura.",
      "C. La eliminación de los protocolos de enrutamiento dinámico.",
      "D. El uso de cables de par trenzado sin blindaje."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica distingue a un \"Switch Modular\" frente a uno de \"Configuración Fija\"?",
    "options": [
      "A. Que no puede ser administrado por consola.",
      "B. Que permite agregar tarjetas o módulos para aumentar puertos y funcionalidades.",
      "C. Que consume menos energía eléctrica.",
      "D. Que solo funciona en la capa de acceso."
    ],
    "correct": 1
  },
  {
    "question": "En el modelo de tres niveles, ¿qué capa se encarga específicamente de aplicar políticas de enrutamiento entre VLANs?",
    "options": [
      "A. Capa de Acceso.",
      "B. Capa de Distribución.",
      "C. Capa de Núcleo.",
      "D. Capa Física."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología de Cisco permite que un grupo de switches apilables comparta la alimentación eléctrica entre ellos?",
    "options": [
      "A. StackPower.",
      "B. PowerOverEthernet (PoE).",
      "C. EnergyWise.",
      "D. VSS (Virtual Switching System)."
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es una ventaja clave de la \"Conmutación de Paquetes\" frente a la \"Conmutación de Circuitos\"?",
    "options": [
      "A. Garantiza un ancho de banda constante y exclusivo para cada usuario.",
      "B. Ofrece una mayor eficiencia en el uso de los recursos de la red para tráfico intermitente.",
      "C. Tiene una latencia inexistente.",
      "D. No requiere direccionamiento IP."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red se utiliza para interconectar diferentes campus geográficamente dispersos de una universidad?",
    "options": [
      "A. LAN.",
      "B. PAN.",
      "C. WAN.",
      "D. WLAN."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué comando se usa para guardar la configuración de la RAM (running- config) a la memoria no volátil (startup-config)?",
    "options": [
      "A. save current-config.",
      "B. write to nvram.",
      "C. copy running-config startup-config.",
      "D. store config."
    ],
    "correct": 2
  },
  {
    "question": "¿Cómo se denomina a la técnica que permite que un puerto de switch detecte automáticamente si el cable conectado es directo o cruzado?",
    "options": [
      "A. Auto-MDIX.",
      "B. Auto-Sensing.",
      "C. Duplex-Auto.",
      "D. Speed-Detect."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando permite visualizar únicamente un resumen rápido del estado de las interfaces en un switch?",
    "options": [
      "A. show interfaces.",
      "B. show ip interface brief.",
      "C. show interface status.",
      "D. show port-summary."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el beneficio primordial de implementar VLANs en una red LAN corporativa?",
    "options": [
      "A. Eliminar la necesidad de utilizar routers.",
      "B. Reducir el tráfico de difusión (broadcast) innecesario y mejorar la seguridad.",
      "C. Aumentar la longitud física de los cables de red.",
      "D. Permitir que los dispositivos funcionen sin direcciones IP."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dispositivo de red es indispensable para permitir que el tráfico fluya entre dos VLANs diferentes?",
    "options": [
      "A. Un switch de capa 2 básico.",
      "B. Un hub o repetidor.",
      "C. Un router o un switch multicapa (capa 3).",
      "D. Un punto de acceso inalámbrico."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué representa la \"Función de Transferencia\" en un sistema de señales?",
    "options": [
      "A. La impedancia de salida del cable.",
      "B. La relación matemática entre la señal de entrada y la señal de salida.",
      "C. El costo económico de transmitir un bit.",
      "D. El número de usuarios que pueden conectarse al filtro."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué indica el parámetro de \"Pérdidas de Inserción\" (S21) en un filtro?",
    "options": [
      "A. Cuánta señal se refleja hacia la fuente.",
      "B. Cuánta energía se pierde al pasar la señal a través del filtro.",
      "C. La velocidad de la luz dentro del material.",
      "D. El número de ceros en la función de transferencia."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro permite pasar las frecuencias por encima de un valor determinado y atenúa las inferiores?",
    "options": [
      "A. Paso Bajo.",
      "B. Paso Alto.",
      "C. Paso Banda.",
      "D. Banda Eliminada."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el objetivo de un filtro de \"Coseno Elevado\" en comunicaciones digitales?",
    "options": [
      "A. Aumentar la potencia de la señal portadora.",
      "B. Minimizar la Interferencia Intersímbolo (ISI).",
      "C. Cambiar el color de los cables de fibra.",
      "D. Encriptar los datos del usuario."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué componente forma la base de un \"Filtro Acoplado\" en hardware?",
    "options": [
      "A. Resistencias y transistores de calor.",
      "B. Inductores y condensadores (LC).",
      "C. Diodos LED y fotorreceptores.",
      "D. Software de procesamiento de texto."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la principal motivación para la migración global hacia IPv6?",
    "options": [
      "A. Aumentar la velocidad de descarga de archivos.",
      "B. Expandir el espacio de direcciones disponibles ante el agotamiento de IPv4.",
      "C. Reducir el costo de los cables de red.",
      "D. Eliminar el uso de servidores DNS."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica permite iniciar conexiones en IPv4 e IPv6 simultáneamente y seleccionar la que responda más rápido?",
    "options": [
      "A. Dual Stack.",
      "B. NAT64.",
      "C. Happy Eyeballs.",
      "D. SLAAC."
    ],
    "correct": 2
  },
  {
    "question": "En una red hospitalaria distribuida, ¿qué solución garantiza que el acceso remoto a los datos médicos sea seguro?",
    "options": [
      "A. Usar una red Wi-Fi abierta con filtrado MAC.",
      "B. Implementar una VPN corporativa con cifrado de extremo a extremo.",
      "C. Conectar todos los equipos a un solo switch central sin seguridad.",
      "D. Publicar los datos en una VLAN pública."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué riesgo crítico se produce si una VPN está mal configurada en una empresa?",
    "options": [
      "A. Pérdida de la sincronización de las VLANs.",
      "B. Exposición de activos internos críticos a accesos no autorizados desde el exterior.",
      "C. El switch deja de recibir energía eléctrica.",
      "D. Se duplica el ancho de banda contratado sin costo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece la tecnología SD-WAN frente a las WAN tradicionales basadas en MPLS?",
    "options": [
      "A. Ancho de banda físicamente ilimitado por aire.",
      "B. Balanceo automatizado de enlaces y priorización inteligente del tráfico de aplicaciones.",
      "C. No requiere el uso de routers en las sucursales.",
      "D. Elimina la necesidad de utilizar direcciones IP."
    ],
    "correct": 1
  },
  {
    "question": "En el diseño de una red empresarial, ¿qué topología ofrece la mayor redundancia y disponibilidad de caminos?",
    "options": [
      "A. Topología en Estrella.",
      "B. Topología en Anillo.",
      "C. Topología en Malla (Mesh).",
      "D. Topología de Bus."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué ocurre técnicamente si falla el nodo central en una topología de red en estrella?",
    "options": [
      "A. Los dispositivos negocian una ruta alternativa automáticamente.",
      "B. Solo se afecta el dispositivo directamente conectado al fallo.",
      "C. Toda la red queda inoperativa.",
      "D. La red aumenta su velocidad de conmutación."
    ],
    "correct": 2
  },
  {
    "question": "¿Por qué es fundamental documentar formalmente un plan de direccionamiento IP?",
    "options": [
      "A. Para reducir el consumo eléctrico de los servidores.",
      "B. Para evitar la duplicidad de rangos y facilitar procesos de auditoría y resolución de fallos.",
      "C. Para sustituir completamente a los técnicos de red.",
      "D. Para eliminar la necesidad de configurar firewalls."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuándo es estrictamente necesario segmentar una red LAN utilizando VLANs?",
    "options": [
      "A. Cuando hay más de 5 computadoras conectadas.",
      "B. Cuando diferentes departamentos manejan datos sensibles y requieren procesos aislados por seguridad.",
      "C. Cuando se desea cambiar el color de los cables de red.",
      "D. Solo cuando se utiliza conexión por fibra óptica."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica distingue a la conmutación de circuitos (usada en telefonía tradicional) de la conmutación de paquetes?",
    "options": [
      "A. Divide los datos en pequeños paquetes con rutas variables.",
      "B. Establece una ruta fija y dedicada antes de que inicie la comunicación.",
      "C. Es más eficiente para el tráfico de datos intermitente como el acceso web.",
      "D. No requiere un medio físico para propagarse."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué estándar de la IEEE define el control de acceso a redes basado en puertos (Network Access Control)?",
    "options": [
      "A. IEEE 802.1Q",
      "B. IEEE 802.1X",
      "C. IEEE 802.3ad",
      "D. IEEE 802.11ax"
    ],
    "correct": 1
  },
  {
    "question": "En una red IPv6, ¿cuál es la función del protocolo Neighbor Discovery (ND)?",
    "options": [
      "A. Traducir direcciones IPv4 a IPv6 mediante túneles.",
      "B. Reemplazar las funciones de ARP y gestionar la resolución de direcciones en el enlace local.",
      "C. Asignar nombres de dominio automáticamente a los hosts.",
      "D. Cifrar el tráfico de la capa de transporte."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué mecanismo de seguridad en switches previene ataques de suplantación de identidad (spoofing) al verificar las asignaciones IP-MAC?",
    "options": [
      "A. Port Security.",
      "B. Dynamic ARP Inspection (DAI).",
      "C. VTP Pruning.",
      "D. BPDU Guard."
    ],
    "correct": 1
  },
  {
    "question": "679. ¿Qué parámetro de una señal indica la potencia promedio en un intervalo de frecuencia específico?",
    "options": [
      "A. Respuesta impulsiva.",
      "B. Densidad Espectral de Potencia (PSD).",
      "C. Factor de cresta.",
      "D. Diagrama de constelación."
    ],
    "correct": 1
  },
  {
    "question": "Desde el punto de vista del diseño de filtros, ¿cuál es la principal desventaja del filtro Elíptico?",
    "options": [
      "A. Tiene una pendiente de atenuación muy suave.",
      "B. Presenta rizado tanto en la banda de paso como en la banda de rechazo.",
      "C. Su retardo de grupo es perfectamente lineal.",
      "D. No puede implementarse en sistemas digitales."
    ],
    "correct": 1
  },
  {
    "question": "En la arquitectura de red jerárquica, ¿cuál es un beneficio de la redundancia en la capa de núcleo (Core)?",
    "options": [
      "A. Garantizar que un fallo en un enlace no deje inoperativa a toda la red del campus.",
      "B. Reducir la cantidad de direcciones IP públicas necesarias.",
      "C. Permitir que los estudiantes compartan sus contraseñas de forma segura.",
      "D. Eliminar el uso de switches de distribución."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué técnica se utiliza en fibra óptica para transmitir múltiples canales de datos en diferentes longitudes de onda sobre un mismo hilo?",
    "options": [
      "A. TDM (Time Division Multiplexing).",
      "B. WDM (Wavelength Division Multiplexing).",
      "C. CDMA (Code Division Multiple Access).",
      "D. Multiplexación por frecuencia analógica."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué componente de una red GPON se instala en las premisas del usuario final para entregar los servicios?",
    "options": [
      "A. OLT (Optical Line Terminal).",
      "B. ONT/ONU (Optical Network Terminal/Unit).",
      "C. Splitter pasivo.",
      "D. Switch de núcleo."
    ],
    "correct": 1
  },
  {
    "question": "Ante un dilema ético donde se le pide reducir la calidad de un material de red sin informar al cliente, el profesional debe:",
    "options": [
      "A. Aceptar el cambio si esto reduce los costos de la universidad.",
      "B. Informar sobre los riesgos técnicos y mantener la integridad de la solución.",
      "C. Delegar la decisión al departamento de compras.",
      "D. Renunciar inmediatamente sin dar explicaciones."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica del pensamiento divergente ayuda a innovar en la infraestructura tecnológica?",
    "options": [
      "A. Seguir únicamente las soluciones recomendadas por un solo fabricante.",
      "B. Explorar múltiples alternativas de diseño antes de seleccionar la más eficiente.",
      "C. Aplicar la misma configuración de hace diez años porque \"siempre ha funcionado\".",
      "D. Evitar el uso de nuevas tecnologías para no correr riesgos."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el prefijo de red utilizado para las direcciones IPv6 de multidifusión (Multicast)?",
    "options": [
      "A. 2000::/3",
      "B. fe80::/10",
      "C. ff00::/8",
      "D. fc00::/7"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué función cumple el comando \"ipv6 unicast-routing\" en un router Cisco?",
    "options": [
      "A. Asignar una dirección IPv6 a la interfaz de gestión.",
      "B. Habilitar el enrutamiento de paquetes IPv6 en el dispositivo.",
      "C. Configurar el servidor DNS para la red IPv6.",
      "D. Activar el cifrado de extremo a extremo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología de transición IPv6 permite encapsular paquetes IPv6 dentro de cabeceras IPv4 para atravesar redes que no soportan IPv6 nativo?",
    "options": [
      "A. Dual Stack.",
      "B. Túneles (6to4, ISATAP).",
      "C. Traducción de direcciones NAT.",
      "D. Subnetting."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué indica una dirección IPv6 que comienza con \"fe80\"?",
    "options": [
      "A. Es una dirección global enrutable en internet.",
      "B. Es una dirección link-local válida solo dentro del segmento físico.",
      "C. Es una dirección reservada para pruebas de loopback.",
      "D. Es una dirección de servidor de correo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se utiliza para la autoconfiguración de direcciones IPv6 sin necesidad de un servidor DHCP centralizado?",
    "options": [
      "A. DNSv6.",
      "B. SLAAC (Stateless Address Autoconfiguration).",
      "C. OSPFv3.",
      "D. RIPng."
    ],
    "correct": 1
  },
  {
    "question": "En un sistema de comunicación, ¿qué es el canal AWGN?",
    "options": [
      "A. Un canal sin ningún tipo de interferencia.",
      "B. Un modelo de canal con ruido aditivo blanco y gaussiano.",
      "C. Un canal que solo transmite señales digitales.",
      "D. Un sistema de antenas inteligentes."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ocurre con la tasa de error (BER) si la relación señal/ruido (SNR) disminuye significativamente?",
    "options": [
      "A. La BER disminuye, mejorando la comunicación.",
      "B. La BER aumenta, incrementando la probabilidad de errores en los datos.",
      "C. La BER se mantiene constante.",
      "D. La señal se vuelve más rápida."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa un diagrama de ojo en telecomunicaciones?",
    "options": [
      "A. La potencia de la antena transmisora.",
      "B. Una herramienta visual para analizar la interferencia intersímbolo y la calidad de la señal.",
      "C. El número de usuarios conectados a un switch.",
      "D. La topología física de la red."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el objetivo de utilizar modulación M-PAM en lugar de una transmisión binaria simple?",
    "options": [
      "A. Reducir la complejidad del receptor.",
      "B. Aumentar la eficiencia espectral transmitiendo más bits por cada símbolo.",
      "C. Eliminar la necesidad de utilizar filtros de radiofrecuencia.",
      "D. Aumentar la potencia de la señal de voz."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué propiedad matemática define a un filtro \"todo polos\"?",
    "options": [
      "A. Su función de transferencia solo tiene ceros.",
      "B. Su función de transferencia no contiene ceros en el numerador (solo una constante).",
      "C. Es un filtro que solo funciona en frecuencias bajas.",
      "D. No tiene respuesta impulsiva."
    ],
    "correct": 1
  },
  {
    "question": "El concepto de \"Confidencialidad\" profesional implica que:",
    "options": [
      "A. Un docente debe compartir las notas de los estudiantes con cualquier persona que lo solicite.",
      "B. La información sensible de la universidad debe protegerse incluso después de terminar la relación laboral.",
      "C. Los manuales de los equipos deben guardarse bajo llave.",
      "D. No se deben documentar los cambios realizados en la red."
    ],
    "correct": 1
  },
  {
    "question": "Actuar con \"Asertividad\" en una reunión de directivos significa:",
    "options": [
      "A. Aceptar todas las críticas sin defender el punto de vista técnico.",
      "B. Expresar las necesidades y opiniones técnicas de forma clara y respetuosa.",
      "C. Imponer la solución técnica mediante gritos y agresividad.",
      "D. Guardar silencio para evitar conflictos con los superiores."
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué es importante la \"Empatía\" en la gestión de equipos de ingeniería?",
    "options": [
      "A. Permite comprender las perspectivas de los colaboradores y mejorar el clima laboral.",
      "B. Facilita el despido de personal sin justificación técnica.",
      "C. Reduce la necesidad de capacitación técnica.",
      "D. Aumenta la velocidad de los switches en la capa de acceso."
    ],
    "correct": 0
  },
  {
    "question": "En un proyecto de desarrollo de software, ¿qué significa \"Sostenibilidad\"?",
    "options": [
      "A. Escribir código rápido que solo funcione una vez.",
      "B. Crear soluciones que sean fáciles de mantener y que tengan un impacto ambiental y social equilibrado.",
      "C. Comprar los servidores más baratos del mercado.",
      "D. No documentar el código para que nadie más pueda usarlo."
    ],
    "correct": 1
  },
  {
    "question": "La resolución de conflictos mediante la \"Negociación\" busca:",
    "options": [
      "A. Que una de las partes pierda todos sus beneficios.",
      "B. Encontrar un acuerdo que satisfaga los intereses de ambas partes y del proyecto.",
      "C. Evitar tomar decisiones importantes.",
      "D. Delegar el problema al rector de la universidad."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es el \"Backscatter\" en el contexto de seguridad y spam?",
    "options": [
      "A. Una técnica para aumentar la velocidad de la fibra óptica.",
      "B. Mensajes de rebote generados por un servidor de correo ante direcciones falsificadas.",
      "C. Un tipo de conector para cables UTP.",
      "D. Una política de VLAN nativa."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece el uso de SFTP (Secure FTP) sobre el protocolo FTP tradicional?",
    "options": [
      "A. Los datos y las credenciales viajan cifrados mediante SSH.",
      "B. Es mucho más rápido al no utilizar verificación de errores.",
      "C. No requiere una dirección IP para funcionar.",
      "D. Solo funciona en redes inalámbricas."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué dispositivo de red opera principalmente en la Capa 1 (Física) del modelo OSI y solo repite señales?",
    "options": [
      "A. Switch multicapa.",
      "B. Hub o Repetidor.",
      "C. Router de borde.",
      "D. Firewall de estado."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la distancia máxima recomendada para un segmento de cable Ethernet (Par trenzado) sin repetidores?",
    "options": [
      "A. 50 metros.",
      "B. 100 metros.",
      "C. 500 metros.",
      "D. 1 kilómetro."
    ],
    "correct": 1
  },
  {
    "question": "En fibra óptica, ¿qué causa la \"Atenuación\"?",
    "options": [
      "A. La luz se vuelve más rápida al avanzar.",
      "B. La pérdida de potencia de la señal debido a la absorción y el esparcimiento en el material.",
      "C. El cambio de color de la chaqueta del cable.",
      "D. El uso de conectores bañados en oro."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza para visualizar la tabla de enrutamiento en un dispositivo Cisco?",
    "options": [
      "A. show ip interfaces.",
      "B. show ip route.",
      "C. show protocols bgp.",
      "D. show running-config routing."
    ],
    "correct": 1
  },
  {
    "question": "En el protocolo OSPF, ¿qué representa el \"Coste\" de un enlace?",
    "options": [
      "A. El precio en dólares del router.",
      "B. La métrica basada en el ancho de banda del enlace.",
      "C. El número de saltos entre routers.",
      "D. El tiempo de garantía del equipo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es una \"Ruta Estática\"?",
    "options": [
      "A. Una ruta que el router aprende automáticamente de sus vecinos.",
      "B. Una ruta configurada manualmente por el administrador que no cambia ante variaciones de topología.",
      "C. Una ruta que solo funciona cuando el router está apagado.",
      "D. Una ruta utilizada exclusivamente para tráfico de voz."
    ],
    "correct": 1
  },
  {
    "question": "709. ¿Cuál es el propósito del comando \"switchport port-security violation shutdown\"?",
    "options": [
      "A. Apagar el switch completo si hay un corto circuito.",
      "B. Desactivar automáticamente el puerto si se detecta una dirección MAC no autorizada.",
      "C. Reducir la velocidad del puerto a 10 Mbps.",
      "D. Reiniciar el puerto cada 5 minutos."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo permite que varios switches físicos aparezcan como un solo switch lógico para simplificar la gestión?",
    "options": [
      "A. VTP.",
      "B. STP.",
      "C. StackWise (Apilamiento).",
      "D. Trunking 802.1Q."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué es el Aliasing en el procesamiento de señales?",
    "options": [
      "A. Un efecto de mejora de la resolución de la señal.",
      "B. Una distorsión causada por muestrear una señal por debajo de la frecuencia de Nyquist.",
      "C. El uso de nombres falsos en una red social.",
      "D. La amplificación de las frecuencias bajas."
    ],
    "correct": 1
  },
  {
    "question": "En la transformada de Fourier, ¿qué representa el eje horizontal en el espectro resultante?",
    "options": [
      "A. El tiempo en segundos.",
      "B. La frecuencia en Hertz (Hz).",
      "C. La amplitud en Voltios.",
      "D. La potencia en Watts."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de modulación digital varía la frecuencia de la portadora según los bits de datos?",
    "options": [
      "A. ASK (Amplitude Shift Keying).",
      "B. FSK (Frequency Shift Keying).",
      "C. PSK (Phase Shift Keying).",
      "D. QAM (Quadrature Amplitude Modulation)."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la principal ventaja de la modulación QAM sobre la modulación PSK simple?",
    "options": [
      "A. Mayor resistencia al ruido atmosférico.",
      "B. Mayor eficiencia espectral al combinar variaciones de amplitud y fase.",
      "C. No requiere el uso de portadoras de alta frecuencia.",
      "D. Es compatible con teléfonos analógicos antiguos."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función cumple el filtro \Matched Filter\ (Filtro Acoplado) en un receptor digital?",
    "options": [
      "A. Aumentar la velocidad de los bits transmitidos.",
      "B. Maximizar la relación señal/ruido (SNR) en el instante de muestreo.",
      "C. Eliminar por completo el consumo de energía del dispositivo.",
      "D. Cambiar el tipo de modulación de la señal recibida."
    ],
    "correct": 1
  },
  {
    "question": "Un plan de Contingencia en un departamento de TI sirve para:",
    "options": [
      "A. Aumentar el presupuesto del año siguiente.",
      "B. Establecer las acciones a seguir ante un fallo crítico de los servicios para asegurar la continuidad.",
      "C. Despedir a los empleados que cometen errores.",
      "D. Comprar licencias de software innecesarias."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es un Stakeholder en un proyecto universitario?",
    "options": [
      "A. Solo los estudiantes de la carrera.",
      "B. Cualquier persona o grupo interesado o afectado por el proyecto (estudiantes, docentes, autoridades, etc.).",
      "C. Únicamente los proveedores de hardware.",
      "D. El personal de limpieza del campus."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué significa Escalabilidad en el diseño de una red de laboratorio?",
    "options": [
      "A. Que los cables se pueden escalar por las paredes.",
      "B. La capacidad de la red para crecer y soportar más usuarios sin perder rendimiento significativamente.",
      "C. Que el switch tiene una escalera integrada.",
      "D. Que la red es muy cara de mantener."
    ],
    "correct": 1
  },
  {
    "question": "El Liderazgo ético en la ingeniería se manifiesta cuando:",
    "options": [
      "A. El director toma todas las decisiones sin consultar a nadie.",
      "B. El líder fomenta la integridad, la transparencia y el desarrollo técnico de su equipo.",
      "C. Se ignoran los fallos de seguridad para terminar a tiempo.",
      "D. Se utiliza la posición para obtener beneficios personales."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta se utiliza para planificar y visualizar los tiempos de un proyecto técnico?",
    "options": [
      "A. Diagrama de Gantt.",
      "B. Hoja de cálculo de Excel para presupuestos.",
      "C. Un diagrama de red de servidores.",
      "D. Un esquema de direccionamiento IP."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué es \"NFV\" (Network Functions Virtualization)?",
    "options": [
      "A. Un método para limpiar los conectores de fibra.",
      "B. La implementación de servicios de red (firewalls, routers) mediante software sobre servidores estándar en lugar de hardware dedicado.",
      "C. El uso de cables virtuales inalámbricos.",
      "D. Un protocolo para impresoras en red."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función del controlador central en una red SDN?",
    "options": [
      "A. Proporcionar energía eléctrica a los switches.",
      "B. Gestionar el plano de control de toda la red de forma centralizada y programable.",
      "C. Almacenar los archivos de los estudiantes.",
      "D. Actuar como un simple teclado para el administrador."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece el uso de contenedores (Docker) frente a máquinas virtuales tradicionales?",
    "options": [
      "A. Son mucho más pesados y difíciles de mover.",
      "B. Mayor eficiencia en el uso de recursos y tiempos de inicio mucho más rápidos.",
      "C. No requieren un sistema operativo para funcionar.",
      "D. Solo funcionan en redes locales de 10 Mbps."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es el \"Edge Computing\"?",
    "options": [
      "A. Poner los servidores en el borde de las mesas.",
      "B. Procesar los datos lo más cerca posible de donde se generan para reducir la latencia.",
      "C. Usar solo cables de fibra óptica.",
      "D. Una técnica para mejorar la estética de los centros de datos."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo de capa de aplicación es la base de la comunicación en el Internet de las Cosas (IoT)?",
    "options": [
      "A. MQTT.",
      "B. SMTP.",
      "C. FTP.",
      "D. BGP."
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es la diferencia principal entre un protocolo de estado de enlace y uno de vector de distancia?",
    "options": [
      "A) El de vector de distancia tiene una visión completa de la topología de la red.",
      "B) El de estado de enlace utiliza algoritmos como Dijkstra para calcular la ruta más corta.",
      "C) Los protocolos de estado de enlace solo funcionan en redes de clase A.",
      "D) El de vector de distancia no permite el uso de máscaras de subred de longitud variable (VLSM)."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué variante de NAT permite que múltiples dispositivos internos utilicen una sola dirección IP pública mediante el uso de puertos?",
    "options": [
      "A) NAT Estático.",
      "B) NAT Dinámico.",
      "C) PAT (Port Address Translation).",
      "D) NAT de Microasignación."
    ],
    "correct": 2
  },
  {
    "question": "Si se requiere una subred para alojar un máximo de 25 hosts utilizables,¿cuál es el prefijo de máscara más eficiente?",
    "options": [
      "A) /24",
      "B) /26",
      "C) /27",
      "D) /28"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el nombre o ID de la VLAN que se asigna por defecto para el tráfico de gestión y control en un switch Cisco nuevo?",
    "options": [
      "A) VLAN 10",
      "B) VLAN 99",
      "C) VLAN 1",
      "D) VLAN 100"
    ],
    "correct": 2
  },
  {
    "question": "¿En qué modo de VTP un switch puede crear y eliminar VLANs localmente sin afectar ni recibir actualizaciones de otros switches del dominio?",
    "options": [
      "A) Modo Server.",
      "B) Modo Client.",
      "C) Modo Transparent.",
      "D) Modo Root."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el valor de la Distancia Administrativa (AD) por defecto para una ruta estática que apunta a una dirección IP de siguiente salto?",
    "options": [
      "A) 0",
      "B) 1",
      "C) 90",
      "D) 110"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo de enrutamiento tiene una Distancia Administrativa por defecto de 110 en dispositivos Cisco?",
    "options": [
      "A) RIP.",
      "B) EIGRP.",
      "C) OSPF.",
      "D) BGP."
    ],
    "correct": 2
  },
  {
    "question": "¿En qué capa del modelo OSI opera un router para determinar la mejor ruta hacia un destino?",
    "options": [
      "A) Capa 2 - Enlace de Datos.",
      "B) Capa 3 - Red.",
      "C) Capa 4 - Transporte.",
      "D) Capa 7 - Aplicación."
    ],
    "correct": 1
  },
  {
    "question": "¿A qué capa del modelo OSI pertenece un switch de configuración fija que solo reenvía tramas basadas en direcciones MAC?",
    "options": [
      "A) Capa 1.",
      "B) Capa 2.",
      "C) Capa 3.",
      "D) Capa 4."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué mecanismo utiliza Ethernet para detectar y gestionar las colisiones en un medio compartido?",
    "options": [
      "A) CSMA/CA.",
      "B) Token Passing.",
      "C) CSMA/CD.",
      "D) Round Robin."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el factor que más afecta la propagación de señales en redes inalámbricas dentro de edificios de oficinas?",
    "options": [
      "A) El color de la pintura de las paredes.",
      "B) Los materiales de construcción (concreto, metal, vidrio).",
      "C) La marca de los cables de alimentación eléctrica.",
      "D) El tipo de teclado utilizado en las estaciones de trabajo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro de la fibra óptica define la capacidad de captación de luz del núcleo?",
    "options": [
      "A) Apertura Numérica (NA).",
      "B) Dispersión Cromática.",
      "C) Coeficiente de Atenuación.",
      "D) Diámetro del revestimiento."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué fuente de luz se utiliza comúnmente en enlaces de fibra óptica multimodo para redes locales (LAN)?",
    "options": [
      "A) Láser de alta potencia.",
      "B) LED o VCSEL.",
      "C) Luz fluorescente.",
      "D) Infrarrojo térmico."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica permite aumentar drásticamente la capacidad de una fibra monomodo espaciando los canales de luz a solo 0.8 nm o menos?",
    "options": [
      "A) CWDM (Coarse WDM).",
      "B) TDM Analógico.",
      "C) DWDM (Dense Wavelength Division Multiplexing).",
      "D) Multiplexación por amplitud."
    ],
    "correct": 2
  },
  {
    "question": "Según el teorema de Shannon-Hartley, la capacidad de un canal depende directamente de:",
    "options": [
      "A) La marca del router utilizado.",
      "B) El ancho de banda y la relación señal/ruido.",
      "C) La longitud del cable de fibra óptica.",
      "D) El sistema operativo del servidor."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la causa principal de la Interferencia Intersímbolo (ISI) en un sistema de transmisión digital?",
    "options": [
      "A) El uso de direcciones IP privadas.",
      "B) La limitación de ancho de banda y la dispersión del canal que hace que los pulsos se traslapen.",
      "C) El exceso de potencia en la antena transmisora.",
      "D) La falta de un servidor DNS en la red local."
    ],
    "correct": 1
  },
  {
    "question": "En un diagrama de ojo, ¿qué característica indica una mayor inmunidad al ruido?",
    "options": [
      "A) Una apertura vertical amplia.",
      "B) Un cierre completo del \"ojo\".",
      "C) Líneas muy delgadas en el cruce por cero.",
      "D) Un color más brillante en la pantalla del osciloscopio."
    ],
    "correct": 0
  },
  {
    "question": "¿Cuántos estados de fase distintos utiliza la modulación BPSK para representar los bits 0 y 1?",
    "options": [
      "A) 1 estado.",
      "B) 2 estados (separados por 180°).",
      "C) 4 estados.",
      "D) 8 estados."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica de codificación se utiliza en constelaciones M-QAM para asegurar que símbolos adyacentes difieran en un solo bit?",
    "options": [
      "A) Codificación Hamming.",
      "B) Codificación de Huffman.",
      "C) Código Gray.",
      "D) Código ASCII."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué parámetro de un filtro describe la selectividad del sistema en función de su ancho de banda y frecuencia de resonancia?",
    "options": [
      "A) Factor de potencia.",
      "B) Factor de calidad (Q).",
      "C) Factor de roll-off.",
      "D) Impedancia característica."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa matemáticamente la respuesta impulsiva h(t) de un sistema lineal e invariante en el tiempo (LTI)?",
    "options": [
      "A) La salida del sistema cuando la entrada es una señal constante.",
      "B) La salida del sistema cuando la entrada es un delta de Dirac delta(t).",
      "C) La energía total consumida por el filtro.",
      "D) La inversa de la transformada de Fourier de la señal de entrada."
    ],
    "correct": 1
  },
  {
    "question": "¿En qué dominio se trabaja principalmente al utilizar la Transformada Z en el procesamiento digital de señales?",
    "options": [
      "A) Dominio del tiempo continuo.",
      "B) Dominio de la frecuencia analógica.",
      "C) Dominio del tiempo discreto (variable compleja z).",
      "D) Dominio de la potencia espectral."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la característica principal de un filtro Chebyshev Tipo I en su banda de paso?",
    "options": [
      "A) Respuesta perfectamente plana (monótona).",
      "B) Presencia de rizado (oscilaciones) antes de la frecuencia de corte.",
      "C) Fase perfectamente lineal.",
      "D) Atenuación infinita en la banda de rechazo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué distingue a un filtro activo de uno pasivo en electrónica?",
    "options": [
      "A) El filtro activo no requiere alimentación externa.",
      "B) El filtro activo utiliza componentes como amplificadores operacionales para proveer ganancia.",
      "C) El filtro pasivo solo puede ser de tipo paso alto.",
      "D) El filtro activo es menos costoso de fabricar."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué concepto describe la toma de decisiones que equilibra el progreso tecnológico con el bienestar social y ambiental a largo plazo?",
    "options": [
      "A) Rentabilidad máxima.",
      "B) Sostenibilidad.",
      "C) Obsolescencia programada.",
      "D) Competitividad agresiva."
    ],
    "correct": 1
  },
  {
    "question": "Si un ingeniero detecta que el software de control de un robot industrial tiene un fallo que pone en riesgo la vida de los operarios, su deber ético es:",
    "options": [
      "A) Continuar con la producción para no perder dinero.",
      "B) Notificar el riesgo de inmediato y detener la operación hasta corregir el fallo.",
      "C) Esperar a que ocurra un accidente para tener evidencia.",
      "D) Vender el robot a otra empresa para trasladar el problema."
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué es obligatoria la confidencialidad de los datos personales de los estudiantes en la plataforma de la facultad?",
    "options": [
      "A) Para evitar que los estudiantes conozcan sus propias notas.",
      "B) Es un deber ético y legal proteger la privacidad de la información sensible.",
      "C) Para que solo el director pueda ver las fotos de los alumnos.",
      "D) No es obligatoria si los datos se usan para fines publicitarios."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece una arquitectura SD-WAN sobre una conexión WAN tradicional?",
    "options": [
      "A) No requiere el uso de proveedores de internet (ISP).",
      "B) Permite el control centralizado del tráfico y la selección inteligente de la mejor ruta por aplicación.",
      "C) Solo funciona con cables de cobre antiguos.",
      "D) Elimina la necesidad de utilizar firewalls."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué modelo de despliegue de nube utiliza una universidad si gestiona su propia infraestructura de servidores de forma exclusiva?",
    "options": [
      "A) Nube Pública.",
      "B) Nube Híbrida.",
      "C) Nube Privada.",
      "D) Nube Comunitaria."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué categoría de servicio de nube ofrece una plataforma completa (Sistemas operativos, bases de datos) para que los desarrolladores desplieguen código?",
    "options": [
      "A) IaaS (Infraestructura como Servicio).",
      "B) PaaS (Plataforma como Servicio).",
      "C) SaaS (Software como Servicio).",
      "D) DaaS (Datos como Servicio)."
    ],
    "correct": 1
  },
  {
    "question": "En el perímetro de una red de campus grande, ¿cuál es la función técnica del firewall?",
    "options": [
      "A) Aumentar el ancho de banda contratado.",
      "B) Inspeccionar y filtrar el tráfico entrante y saliente según políticas de seguridad.",
      "C) Cargar las baterías de los switches de acceso.",
      "D) Asignar nombres DNS a los servidores internos."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ocurre con el flujo de datos si falla un enlace redundante en una topología de malla correctamente configurada?",
    "options": [
      "A) La red deja de funcionar por completo.",
      "B) El tráfico se redirige automáticamente por una ruta alternativa sin interrumpir el servicio.",
      "C) El switch principal debe reiniciarse manualmente.",
      "D) Los datos se pierden permanentemente."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el tamaño (en bytes) de la etiqueta que agrega el protocolo 802.1Q a una trama Ethernet para identificar la VLAN?",
    "options": [
      "A) 2 bytes.",
      "B) 4 bytes.",
      "C) 8 bytes.",
      "D) 64 bytes."
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué se recomienda cambiar la VLAN nativa (VLAN 1) por otra no utilizada en los enlaces troncales?",
    "options": [
      "A) Porque la VLAN 1 es más lenta.",
      "B) Para mitigar riesgos de seguridad como el salto de VLAN (VLAN hopping).",
      "C) Porque la VLAN 1 no soporta tráfico de voz.",
      "D) Para ahorrar memoria en el switch."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando de configuración global permite definir la dirección IP a la que el switch envía tráfico fuera de su subred local?",
    "options": [
      "A) ip default-gateway [IP]",
      "B) ip route 0.0.0.0 0.0.0.0",
      "C) gateway address [IP]",
      "D) set default-ip [IP]"
    ],
    "correct": 0
  },
  {
    "question": "¿Cómo se accede al modo de configuración para establecer la contraseña de acceso remoto (Telnet/SSH) en un dispositivo Cisco?",
    "options": [
      "A) line console 0",
      "B) line vty 0 4",
      "C) interface vlan 1",
      "D) enable secret"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué información proporciona el comando \"show flash:\" en un router o switch?",
    "options": [
      "A) El historial de comandos escritos por el usuario.",
      "B) Los archivos almacenados en la memoria flash, incluyendo la imagen del sistema operativo (IOS).",
      "C) La temperatura actual de la placa base.",
      "D) La lista de usuarios conectados por Wi-Fi."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el objetivo de latencia máxima (extremo a extremo) que busca alcanzar la tecnología 5G para aplicaciones críticas?",
    "options": [
      "A) 100 ms.",
      "B) 50 ms.",
      "C) 1 ms.",
      "D) 10 ms."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué término describe la cantidad de cambios de estado de la señal por segundo, independientemente de cuántos bits transporte cada cambio?",
    "options": [
      "A) Bit Rate.",
      "B) Baud Rate (Tasa de baudios).",
      "C) Throughput.",
      "D) Ancho de banda."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la causa técnica más común de la pérdida de paquetes en un canal saturado?",
    "options": [
      "A) El exceso de cables en el rack.",
      "B) El desbordamiento de las colas (buffers) en los dispositivos de red debido a la congestión.",
      "C) El uso de una versión antigua de Windows.",
      "D) La falta de iluminación en el centro de datos."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza en el entorno de Cisco para verificar de forma rápida el estado y el resumen de las sesiones BGP activas?",
    "options": [
      "A. show bgp status",
      "B. show ip bgp summary",
      "C. ping bgp neighbors",
      "D. check bgp neighbors"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representan las siglas ASN en el contexto del enrutamiento global en Internet?",
    "options": [
      "A. Área de Seguridad de la Red",
      "B. Autonomous System Number",
      "C. Asignación de Subredes Nacionales",
      "D. Análisis de Servicios de Nube"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la cantidad total de bits que componen una dirección IPv4 estándar?",
    "options": [
      "A. 128 bits",
      "B. 64 bits",
      "C. 32 bits",
      "D. 16 bits"
    ],
    "correct": 2
  },
  {
    "question": "¿De cuántos bits consta una dirección bajo el protocolo IPv6?",
    "options": [
      "A. 32 bits",
      "B. 64 bits",
      "C. 128 bits",
      "D. 256 bits"
    ],
    "correct": 2
  },
  {
    "question": "En la caracterización de filtros, ¿qué parámetro se asocia directamente con las pérdidas de inserción?",
    "options": [
      "A. S11",
      "B. S22",
      "C. S21",
      "D. S12"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué parámetro de la matriz de dispersión indica las pérdidas de retorno o adaptación de un filtro?",
    "options": [
      "A. S21",
      "B. S11",
      "C. S22",
      "D. S12"
    ],
    "correct": 1
  },
  {
    "question": "¿Cómo se denomina al filtro que permite el paso exclusivo de frecuencias inferiores a su frecuencia de corte?",
    "options": [
      "A. Paso Alto",
      "B. Paso Banda",
      "C. Paso Bajo",
      "D. Banda Eliminada"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de filtro permite la transmisión de señales con frecuencias superiores a la frecuencia de corte definida?",
    "options": [
      "A. Paso Bajo",
      "B. Paso Alto",
      "C. Paso Banda",
      "D. Rechazo de Banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de filtro se caracteriza por tener rizado específicamente en su banda de paso?",
    "options": [
      "A. Butterworth",
      "B. Bessel",
      "C. Chebyshev Tipo I",
      "D. Chebyshev Tipo II"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué filtro es reconocido por ofrecer un retardo de grupo plano y constante en su banda de paso?",
    "options": [
      "A. Elíptico",
      "B. Butterworth",
      "C. Bessel",
      "D. Chebyshev"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué significan las siglas LAN en el ámbito de las arquitecturas de red?",
    "options": [
      "A. Long Area Network",
      "B. Local Area Network",
      "C. Local Access Network",
      "D. Local Automated Network"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de red se utiliza para interconectar múltiples campus u organizaciones a grandes distancias geográficas?",
    "options": [
      "A. LAN",
      "B. PAN",
      "C. WAN",
      "D. WLAN"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la función principal del protocolo DHCP en una infraestructura de red empresarial?",
    "options": [
      "A. Traducir nombres de dominio a direcciones IP",
      "B. Asignar direcciones IP de forma automática a los dispositivos",
      "C. Enrutar paquetes entre diferentes sistemas autónomos",
      "D. Resolver direcciones físicas MAC"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se encarga de traducir nombres de dominio fáciles de recordar en sus respectivas direcciones IP?",
    "options": [
      "A. DHCP",
      "B. HTTP",
      "C. DNS",
      "D. SMTP"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el propósito del protocolo ARP en una red local basada en TCP/IP?",
    "options": [
      "A. Segmentar archivos de gran tamaño",
      "B. Resolver o convertir direcciones IP en direcciones físicas MAC",
      "C. Asignar puertas de enlace predeterminadas",
      "D. Administrar el acceso a páginas web"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué estándar internacional se utiliza para el etiquetado de tramas en enlaces troncales (trunks)?",
    "options": [
      "A. IEEE 802.3",
      "B. IEEE 802.11",
      "C. IEEE 802.1Q",
      "D. IEEE 802.15"
    ],
    "correct": 2
  },
  {
    "question": "Por motivos de seguridad, ¿qué acción se recomienda realizar con la VLAN nativa en un puerto troncal?",
    "options": [
      "A. Mantener la VLAN 1 por defecto",
      "B. Eliminar la posibilidad de comunicación troncal",
      "C. Asignar una VLAN no utilizada para el tráfico sin etiquetar",
      "D. Compartir el ID con la VLAN de gestión académica"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la VLAN asignada por defecto a todos los puertos de un switch Cisco sin configuración previa?",
    "options": [
      "A. VLAN 0",
      "B. VLAN 100",
      "C. VLAN 1",
      "D. VLAN 10"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa del modelo jerárquico de tres niveles debe proporcionar baja latencia y la más alta disponibilidad?",
    "options": [
      "A. Capa de Acceso",
      "B. Capa de Distribución",
      "C. Capa de Núcleo (Core)",
      "D. Capa de Servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué capa de la arquitectura jerárquica de red proporciona conectividad directa a los usuarios finales?",
    "options": [
      "A. Capa de Núcleo",
      "B. Capa de Distribución",
      "C. Capa de Acceso",
      "D. Capa de Transporte"
    ],
    "correct": 2
  },
  {
    "question": "¿En qué capa del modelo jerárquico se aplican típicamente las políticas de seguridad y enrutamiento entre VLANs?",
    "options": [
      "A. Capa de Acceso",
      "B. Capa de Distribución",
      "C. Capa de Núcleo",
      "D. Capa Física"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de switch permite la adición de tarjetas de línea o módulos para expandir su capacidad de puertos?",
    "options": [
      "A. Switch Fijo",
      "B. Switch Apilable",
      "C. Switch Modular",
      "D. Switch Virtual"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué característica principal distingue a los switches de configuración fija?",
    "options": [
      "A. Se pueden expandir mediante tarjetas de línea",
      "B. No permiten expansión física más allá de su configuración de fábrica",
      "C. Solo funcionan en la capa de núcleo",
      "D. No requieren alimentación eléctrica redundante"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece la conmutación de paquetes frente a la conmutación de circuitos?",
    "options": [
      "A. Uso exclusivo de un canal dedicado",
      "B. Mayor eficiencia en el aprovechamiento de los recursos de la red",
      "C. Menor retardo de propagación garantizado",
      "D. No requiere encabezados de direccionamiento"
    ],
    "correct": 1
  },
  {
    "question": "Durante un proceso de resolución de problemas, ¿qué comando permite verificar la configuración guardada en la NVRAM?",
    "options": [
      "A. show running-config",
      "B. show flash",
      "C. show startup-config",
      "D. show version"
    ],
    "correct": 2
  },
  {
    "question": "En la toma de decisiones profesional, un indicador clave del pensamiento crítico es:",
    "options": [
      "A. Seguir siempre la opinión de la mayoría sin cuestionar",
      "B. Reconocer y evaluar los sesgos personales y grupales",
      "C. Priorizar la rapidez de ejecución sobre la veracidad de los datos",
      "D. Evitar la consulta con otros expertos de la facultad"
    ],
    "correct": 1
  },
  {
    "question": "Desde la perspectiva ética, ¿bajo qué principios debe actuar un profesional de la ingeniería?",
    "options": [
      "A. Beneficio personal y ambición económica",
      "B. Transparencia y honestidad en sus decisiones",
      "C. Competitividad agresiva ante colegas",
      "D. Cumplimiento de órdenes sin cuestionar su moralidad"
    ],
    "correct": 1
  },
  {
    "question": "¿Con qué está relacionado estrechamente el concepto de \"sostenibilidad\" en la práctica profesional?",
    "options": [
      "A. Obtener ganancias elevadas en el corto plazo",
      "B. Equilibrar el progreso económico con el impacto social y ambiental",
      "C. Reducir costos mediante el uso de materiales de baja calidad",
      "D. Cumplir únicamente con los requisitos legales mínimos indispensables"
    ],
    "correct": 1
  },
  {
    "question": "Ante la detección de un conflicto de interés, ¿cuál es la conducta ética adecuada?",
    "options": [
      "A. Continuar con el proceso sin mencionarlo para no afectar el cronograma",
      "B. Declararlo abiertamente y abstenerse de participar en la decisión",
      "C. Delegar la responsabilidad a un subordinado sin informarle del conflicto",
      "D. Ocultar la información para proteger la imagen institucional"
    ],
    "correct": 1
  },
  {
    "question": "En la resolución de problemas técnicos, ¿qué permite la creatividad profesional?",
    "options": [
      "A. Resolver problemas mediante enfoques alternativos y no tradicionales",
      "B. Seguir procedimientos estándar sin considerar el contexto",
      "C. Minimizar el análisis crítico para ganar tiempo",
      "D. Evitar cualquier tipo de innovación que suponga riesgo"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué implica una comunicación efectiva en el ámbito profesional?",
    "options": [
      "A. Usar un lenguaje técnico complejo en todo momento",
      "B. Transmitir información de forma clara y adaptada al receptor",
      "C. Priorizar la cantidad de información sobre la calidad del mensaje",
      "D. Evitar la retroalimentación para no generar debates"
    ],
    "correct": 1
  },
  {
    "question": "¿Cómo contribuye la escucha activa a la comunicación dentro de un equipo de ingeniería?",
    "options": [
      "A. Permite responder antes de que el emisor termine su idea",
      "B. Facilita la imposición de criterios técnicos personales",
      "C. Ayuda a comprender integralmente el mensaje para responder adecuadamente",
      "D. Reduce la necesidad de interactuar con el resto del grupo"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la distinción principal de la comunicación asertiva?",
    "options": [
      "A. Aceptar todas las peticiones para evitar conflictos laborales",
      "B. Expresar opiniones y necesidades de manera clara y respetuosa",
      "C. Imponer el punto de vista propio por encima de los demás",
      "D. Utilizar un tono ambiguo para evitar compromisos técnicos"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica es esencial en una comunicación escrita formal por correo electrónico?",
    "options": [
      "A. Uso de abreviaturas y lenguaje coloquial para agilizar la lectura",
      "B. Estilo conciso, estructurado y cuidado de la ortografía y gramática",
      "C. Inclusión de información irrelevante para demostrar dominio del tema",
      "D. Omisión de saludos y despedidas para ser más directo"
    ],
    "correct": 1
  },
  {
    "question": "De acuerdo con las buenas prácticas profesionales, ¿cómo debe ser una retroalimentación constructiva?",
    "options": [
      "A. Genérica y centrada únicamente en elogios",
      "B. Específica, centrada en el comportamiento y orientada a la mejora",
      "C. Reservada exclusivamente para situaciones de crisis extrema",
      "D. Entregada siempre en público para que sirva de ejemplo punitivo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza para verificar los registros o eventos generados por el sistema operativo en un switch?",
    "options": [
      "A. show status",
      "B. show logging",
      "C. show interface security",
      "D. show nvram"
    ],
    "correct": 1
  },
  {
    "question": "Para verificar si la función de seguridad de puerto (Port Security) está activa en una interfaz, ¿qué comando se aplica?",
    "options": [
      "A. show interface security",
      "B. show running-config",
      "C. show port-security interface [interfaz]",
      "D. show mac address-table"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué característica distingue a la arquitectura Cisco Borderless Network?",
    "options": [
      "A. Solo permite conexiones por cable en la red local",
      "B. Permite conectividad segura desde cualquier lugar y dispositivo",
      "C. Requiere el uso de una sola marca de dispositivos finales",
      "D. Elimina la necesidad de utilizar protocolos de capa 3"
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué es fundamental la redundancia en los enlaces de una Red de Área Metropolitana (MAN)?",
    "options": [
      "A. Para balancear el consumo eléctrico de los usuarios residenciales",
      "B. Por la criticidad de servicios urbanos como hospitales y universidades",
      "C. Para segmentar el tráfico de voz de forma física",
      "D. Para evitar el uso de redes inalámbricas"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la característica principal de una red convergente moderna?",
    "options": [
      "A. Utiliza exclusivamente tecnología de fibra óptica monomodo",
      "B. Integra servicios de voz, datos y video en una sola infraestructura común",
      "C. Opera sin necesidad de estar conectada a la red Internet",
      "D. Es una red diseñada solo para la transmisión de archivos de texto"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo constituye la base fundamental para que funcionen las redes convergentes?",
    "options": [
      "A. SMTP",
      "B. HTTP",
      "C. IP (Protocolo de Internet)",
      "D. FTP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tecnología permite administrar y programar los recursos de red de manera centralizada?",
    "options": [
      "A. VoIP",
      "B. DHCP",
      "C. SDN (Redes Definidas por Software)",
      "D. DNS"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué organización se encarga de distribuir los bloques de direcciones IP de manera global?",
    "options": [
      "A. ISP local",
      "B. DNS raíz",
      "C. IANA",
      "D. LACNIC"
    ],
    "correct": 2
  },
  {
    "question": "¿En qué región geográfica administra LACNIC la asignación de direcciones IP?",
    "options": [
      "A. América del Norte",
      "B. Europa y Medio Oriente",
      "C. América Latina y el Caribe",
      "D. Asia y el Pacífico"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué dirección IP de las siguientes pertenece al rango de direcciones privadas de Clase A?",
    "options": [
      "A. 172.16.10.1",
      "B. 192.168.1.1",
      "C. 10.100.50.25",
      "D. 11.0.0.1"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué rango de direcciones IPv4 pertenece a las direcciones privadas de Clase C?",
    "options": [
      "A. 10.0.0.0 a 10.255.255.255",
      "B. 172.16.0.0 a 172.31.255.255",
      "C. 192.168.0.0 a 192.168.255.255",
      "D. 200.0.0.0 a 200.255.255.255"
    ],
    "correct": 2
  },
  {
    "question": "En una máscara de subred expresada como 255.255.255.0, ¿cuántos bits se reservan para la red?",
    "options": [
      "A. 8 bits",
      "B. 16 bits",
      "C. 24 bits",
      "D. 32 bits"
    ],
    "correct": 2
  },
  {
    "question": "En la red 192.168.1.0/24, ¿cuál es la dirección reservada para el broadcast?",
    "options": [
      "A. 192.168.1.0",
      "B. 192.168.1.1",
      "C. 192.168.1.255",
      "D. 192.168.1.254"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el primer paso indispensable antes de pasar una red diseñada al entorno de producción?",
    "options": [
      "A. Tomar capturas de pantalla de la configuración inicial",
      "B. Desactivar todos los firewalls para agilizar el tráfico",
      "C. Realizar una auditoría previa y pruebas de funcionamiento exhaustivas",
      "D. Eliminar todas las VLANs configuradas durante el diseño"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el objetivo principal de documentar detalladamente el diseño de una red?",
    "options": [
      "A. Aumentar el tráfico de difusión en la red local",
      "B. Mejorar la estética del centro de datos",
      "C. Facilitar la resolución de problemas y el mantenimiento futuro",
      "D. Reducir la seguridad física de los equipos activos"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de registro DNS se utiliza específicamente para resolver nombres de dominio en direcciones IPv6?",
    "options": [
      "A. Registro A",
      "B. Registro MX",
      "C. Registro AAAA",
      "D. Registro CNAME"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la velocidad de transmisión típica para el tráfico \"aguas arriba\" (upstream) en una red GPON?",
    "options": [
      "A. 2.5 Gbps",
      "B. 1.25 Gbps",
      "C. 10 Gbps",
      "D. 155 Mbps"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuántos bits componen la estructura de una dirección bajo el protocolo IPv6?",
    "options": [
      "A. 32 bits",
      "B. 64 bits",
      "C. 128 bits",
      "D. 256 bits"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué característica técnica distingue a la fibra óptica bajo la recomendación UIT-T G.652.D?",
    "options": [
      "A. Es una fibra multimodo para distancias cortas",
      "B. Presenta la eliminación del water peak (pico de agua) para operar en todo el espectro",
      "C. Está diseñada exclusivamente para redes submarinas",
      "D. Solo puede operar en la ventana de 850 nm"
    ],
    "correct": 1
  },
  {
    "question": "En el modelo jerárquico de red, ¿cuál es la función principal de la capa de núcleo (Core)?",
    "options": [
      "A. Conectar dispositivos finales como impresoras y PC",
      "B. Realizar el enrutamiento de alta velocidad y asegurar la disponibilidad del backbone",
      "C. Aplicar políticas de seguridad detalladas y listas de control de acceso (ACLs)",
      "D. Distribuir direcciones IP a través de DHCP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se utiliza para resolver una dirección IP conocida en una dirección física MAC en una red local?",
    "options": [
      "A. DNS",
      "B. DHCP",
      "C. ARP",
      "D. ICMP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tecnología permite la coexistencia de IPv4 e IPv6 permitiendo que un dispositivo procese ambos protocolos simultáneamente?",
    "options": [
      "A. NAT64",
      "B. Dual Stack (Doble Pila)",
      "C. Túneles 6to4",
      "D. SLAAC"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el rango de direcciones IP privadas pertenecientes a la Clase A según el estándar?",
    "options": [
      "A. 172.16.0.0 a 172.31.255.255",
      "B. 192.168.0.0 a 192.168.255.255",
      "C. 10.0.0.0 a 10.255.255.255",
      "D. 224.0.0.0 a 239.255.255.255"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la función del protocolo BGP en la infraestructura de Internet?",
    "options": [
      "A. Asignar direcciones IP dentro de una red LAN corporativa",
      "B. Enrutar tráfico entre diferentes sistemas autónomos (ASN)",
      "C. Traducir nombres de sitios web en direcciones físicas",
      "D. Gestionar la seguridad de los puertos de un switch de acceso"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué fenómeno físico en la fibra óptica causa la pérdida de potencia de la señal a medida que se propaga por el medio?",
    "options": [
      "A. Dispersión",
      "B. Atenuación",
      "C. Refracción",
      "D. Reflexión"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de fibra óptica permite la propagación de un solo modo de luz y es ideal para largas distancias?",
    "options": [
      "A. Multimodo",
      "B. Coaxial",
      "C. Monomodo",
      "D. Par trenzado"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué dispositivo pasivo se utiliza en una arquitectura GPON para dividir la señal óptica y servir a múltiples usuarios?",
    "options": [
      "A. Router NAT",
      "B. Switch multicapa",
      "C. Splitter óptico",
      "D. Repetidor Wi-Fi"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la ventana de operación (longitud de onda) típica para comunicaciones de fibra óptica de larga distancia con menor atenuación?",
    "options": [
      "A. 850 nm",
      "B. 1310 nm",
      "C. 1550 nm",
      "D. 650 nm"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué norma de la IEEE regula las conexiones cableadas de Ethernet en redes LAN?",
    "options": [
      "A. IEEE 802.11",
      "B. IEEE 802.3",
      "C. IEEE 802.15",
      "D. IEEE 802.1Q"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el propósito principal de un filtro de \"coseno elevado\" en un sistema de comunicación digital?",
    "options": [
      "A. Aumentar la potencia de la señal transmitida",
      "B. Minimizar la interferencia intersímbolo (ISI)",
      "C. Cifrar los datos para mayor seguridad",
      "D. Cambiar la frecuencia portadora"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica de modulación digital representa los datos variando la fase de la señal portadora en cuatro estados posibles?",
    "options": [
      "A. BPSK",
      "B. QPSK",
      "C. ASK",
      "D. FSK"
    ],
    "correct": 1
  },
  {
    "question": "Según el teorema de Nyquist, para evitar el aliasing, la frecuencia de muestreo debe ser:",
    "options": [
      "A. Igual a la frecuencia máxima de la señal",
      "B. Al menos el doble de la frecuencia máxima de la señal",
      "C. La mitad de la frecuencia máxima de la señal",
      "D. Independiente de la frecuencia de la señal"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro mide la proporción de bits recibidos con error respecto al total de bits transmitidos?",
    "options": [
      "A. SNR (Relación señal-ruido)",
      "B. BER (Bit Error Rate)",
      "C. Jitter",
      "D. Ancho de banda"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el filtro que ofrece una respuesta en magnitud lo más plana posible en la banda de paso?",
    "options": [
      "A. Chebyshev Tipo I",
      "B. Bessel",
      "C. Butterworth",
      "D. Elíptico"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué comando se utiliza en un switch Cisco para visualizar las VLANs configuradas y los puertos asignados a ellas?",
    "options": [
      "A. show ip route",
      "B. show vlan brief",
      "C. show interface status",
      "D. show running-config"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el beneficio de utilizar el protocolo Spanning Tree (STP) en una red con enlaces redundantes?",
    "options": [
      "A. Aumentar la velocidad de transmisión de datos",
      "B. Evitar bucles de capa 2 bloqueando rutas redundantes de forma lógica",
      "C. Asignar direcciones IP automáticamente",
      "D. Permitir que varios switches funcionen como uno solo"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando activa la seguridad de puerto en una interfaz de un switch Cisco?",
    "options": [
      "A. switchport mode trunk",
      "B. switchport port-security",
      "C. switchport access vlan 10",
      "D. speed 100"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo es la base para la integración de voz, datos y video en las redes convergentes modernas?",
    "options": [
      "A. HTTP",
      "B. IP (Internet Protocol)",
      "C. SMTP",
      "D. FTP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dispositivo de red utiliza una tabla de direcciones MAC para decidir hacia qué puerto reenviar una trama?",
    "options": [
      "A. Router",
      "B. Hub",
      "C. Switch",
      "D. Firewall"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué organización administra el espacio de direcciones IP en la región de América Latina y el Caribe?",
    "options": [
      "A. ARIN",
      "B. RIPE NCC",
      "C. LACNIC",
      "D. APNIC"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué indica el valor 255 en una posición de la máscara de subred?",
    "options": [
      "A. Que el octeto es para el host",
      "B. Que el octeto contiene solo ceros",
      "C. Que el octeto pertenece a la parte de red (todos los bits en 1)",
      "D. Que la dirección es de broadcast"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué comando se usa para establecer la puerta de enlace predeterminada en un switch de capa 2?",
    "options": [
      "A. ip default-gateway [IP]",
      "B. ip route 0.0.0.0 0.0.0.0 [IP]",
      "C. switchport gateway [IP]",
      "D. set gateway [IP]"
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es la principal motivación para la creación e implementación del protocolo IPv6?",
    "options": [
      "A. Mejorar la estética de las direcciones",
      "B. Expandir el espacio de direccionamiento ante el agotamiento de IPv4",
      "C. Eliminar la necesidad de utilizar routers",
      "D. Hacer que el internet sea gratuito"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología de red permite priorizar el tráfico de aplicaciones críticas sobre el tráfico menos sensible?",
    "options": [
      "A. Seguridad",
      "B. QoS (Calidad de Servicio)",
      "C. Escalabilidad",
      "D. Tolerancia a fallos",
      "Conceptos Generales de Telecomunicaciones"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué unidad se utiliza comúnmente para expresar la frecuencia de una señal electromagnética?",
    "options": [
      "A. Segundos",
      "B. Hertz (Hz)",
      "C. Voltios",
      "D. Amperios"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta matemática permite convertir una señal del dominio del tiempo al dominio de la frecuencia?",
    "options": [
      "A. Transformada de Laplace",
      "B. Transformada de Fourier",
      "C. Derivada",
      "D. Integral definida"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el medio de transmisión guiado que ofrece el mayor ancho de banda y menor susceptibilidad a interferencias?",
    "options": [
      "A. Par trenzado (UTP)",
      "B. Cable coaxial",
      "C. Fibra óptica",
      "D. Aire (Radiofrecuencia)"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué técnica permite transmitir múltiples señales por un mismo medio compartiendo diferentes intervalos de tiempo?",
    "options": [
      "A. FDM (Frequency Division Multiplexing)",
      "B. TDM (Time Division Multiplexing)",
      "C. WDM (Wavelength Division Multiplexing)",
      "D. CDM (Code Division Multiplexing)"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el nombre del fenómeno donde una señal llega al receptor por múltiples caminos debido a reflexiones?",
    "options": [
      "A. Atenuación",
      "B. Multipath (Multitrayectoria)",
      "C. Absorción",
      "D. Refracción"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué acción demuestra integridad profesional ante el descubrimiento de un error en un diseño de red ya implementado?",
    "options": [
      "A. Ocultar el error para evitar críticas de las autoridades",
      "B. Informar oportunamente, asumir responsabilidad y proponer una solución",
      "C. Culpar a los proveedores del hardware",
      "D. Ignorar el error si el sistema aún no ha fallado"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué implica actuar con responsabilidad social en un proyecto de telecomunicaciones?",
    "options": [
      "A. Maximizar los beneficios económicos sin importar el entorno",
      "B. Considerar los impactos de las acciones en la comunidad y el medio ambiente",
      "C. Cumplir únicamente con los requisitos mínimos legales",
      "D. Reducir costos a cualquier precio"
    ],
    "correct": 1
  },
  {
    "question": "En una reunión técnica, ¿cuál es la característica de la comunicación asertiva?",
    "options": [
      "A. Aceptar todas las ideas de los demás para evitar discusiones",
      "B. Expresar opiniones técnicas y necesidades de forma clara, directa y respetuosa",
      "C. Imponer la propia visión sin escuchar a los colegas",
      "D. Guardar silencio para no comprometerse con ninguna solución"
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué es fundamental la confidencialidad de la información en el trabajo de un ingeniero?",
    "options": [
      "A. Es un deber ético que protege activos sensibles, incluso después de terminar la relación laboral",
      "B. Ayuda a que nadie más aprenda cómo funciona la red",
      "C. Es una forma de evitar que la competencia mejore",
      "D. Solo es necesaria si el contrato lo especifica explícitamente"
    ],
    "correct": 0
  },
  {
    "question": "El concepto de Sostenibilidad en ingeniería se refiere a:",
    "options": [
      "A. Obtener resultados rápidos a cualquier costo",
      "B. Decisiones que equilibran el progreso económico, social y ambiental a largo plazo",
      "C. Mantener el mismo hardware durante décadas para ahorrar",
      "D. Usar software que nunca requiera actualizaciones"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el objetivo principal de las Redes Definidas por Software (SDN)?",
    "options": [
      "A. Eliminar el uso de cables físicos",
      "B. Permitir la administración de la red de manera centralizada y programable",
      "C. Hacer que el internet sea más barato para el usuario final",
      "D. Sustituir a los routers por computadoras de escritorio"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué componente de una red SDN se encarga de gestionar la lógica de enrutamiento y las políticas de forma centralizada?",
    "options": [
      "A. Switch de datos",
      "B. Controlador SDN",
      "C. Servidor DNS",
      "D. Gateway predeterminado"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica permite que los datos viajen por una ruta lógica fija establecida antes de la comunicación?",
    "options": [
      "A. Conmutación de paquetes",
      "B. Circuitos virtuales",
      "C. Conmutación de datagramas",
      "D. Enrutamiento dinámico"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece la tecnología MIMO en redes inalámbricas modernas?",
    "options": [
      "A. Reduce el consumo de energía del dispositivo",
      "B. Mejora la eficiencia espectral y la tasa de datos mediante múltiples antenas",
      "C. Elimina por completo la necesidad de una portadora",
      "D. Permite que la señal atraviese cualquier objeto metálico"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el protocolo de enrutamiento que se considera el estándar para la comunicación entre sistemas autónomos en Internet?",
    "options": [
      "A. OSPF",
      "B. BGP",
      "C. RIP",
      "D. EIGRP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se usa para verificar si un puerto de switch está funcionando en modo dúplex completo o medio?",
    "options": [
      "A. show ip interface brief",
      "B. show interfaces",
      "C. show running-config",
      "D. show vlan brief"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando guarda la configuración actual del switch en la memoria NVRAM para que no se pierda al reiniciar?",
    "options": [
      "A. save config",
      "B. copy running-config startup-config",
      "C. write memory",
      "D. store running-config"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando permite cambiar el nombre de un dispositivo Cisco en el modo de configuración global?",
    "options": [
      "A. hostname [nombre]",
      "B. set name [nombre]",
      "C. device-name [nombre]",
      "D. host-id [nombre]"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra la tabla de direcciones MAC aprendidas por el switch?",
    "options": [
      "A. show mac address-table",
      "B. show arp",
      "C. show ip route",
      "D. show interface status"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando muestra un resumen detallado de la configuración del sistema, incluyendo la versión del IOS y el tiempo de actividad?",
    "options": [
      "A. show running-config",
      "B. show version",
      "C. show flash",
      "D. show interfaces"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función principal de la capa de distribución en el modelo jerárquico de red?",
    "options": [
      "A) Proporcionar acceso directo a los dispositivos finales.",
      "B) Servir como punto de agregación y aplicar políticas de seguridad y enrutamiento entre VLANs.",
      "C) Garantizar la conmutación de altísima velocidad en el backbone.",
      "D) Conectar la red local directamente con el proveedor de servicios de Internet (ISP)."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando de Cisco IOS se utiliza para asignar una dirección de gateway a un switch de Capa 2 para permitir su gestión remota desde otra red?",
    "options": [
      "A) ip route 0.0.0.0 0.0.0.0",
      "B) ip default-gateway",
      "C) gateway-address",
      "D) switchport default-gateway"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología de Cisco permite que varios switches se comporten como un solo dispositivo lógico al conectarse físicamente en pila?",
    "options": [
      "A) VTP (VLAN Trunking Protocol).",
      "B) EtherChannel.",
      "C) Stackable switches (Switches apilables).",
      "D) HSRP (Hot Standby Router Protocol)."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué característica define a la fibra óptica monomodo frente a la multimodo?",
    "options": [
      "A) Posee un núcleo más grande que permite múltiples rayos de luz.",
      "B) Tiene un núcleo muy pequeño que permite un solo camino o modo de propagación, ideal para largas distancias.",
      "C) Utiliza exclusivamente luz LED de bajo costo.",
      "D) Es más susceptible a la dispersión modal."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué fenómeno permite que la luz permanezca confinada dentro del núcleo de la fibra óptica mientras viaja?",
    "options": [
      "A) Refracción simple.",
      "B) Reflexión total interna.",
      "C) Absorción molecular.",
      "D) Difracción de onda."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la máscara de subred abreviada (prefijo) para una red que utiliza 255.255.255.128?",
    "options": [
      "A) /24",
      "B) /25",
      "C) /26",
      "D) /27"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica permite a un router NAT traducir múltiples direcciones privadas a una sola dirección pública utilizando diferentes números de puerto?",
    "options": [
      "A) NAT Estático.",
      "B) NAT Dinámico.",
      "C) PAT (Port Address Translation).",
      "D) NAT64."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la principal ventaja de utilizar redes definidas por software (SDN)?",
    "options": [
      "A) Eliminan la necesidad de utilizar cables de red físicos.",
      "B) Permiten administrar y programar la red de manera centralizada y dinámica.",
      "C) Reducen la velocidad de conmutación de los paquetes.",
      "D) Funcionan únicamente con tecnología inalámbrica."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando inicia el proceso de configuración del protocolo BGP en un dispositivo Cisco?",
    "options": [
      "A) start bgp",
      "B) router bgp [ASN]",
      "C) enable bgp",
      "D) bgp routing"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de protocolo es OSPF basado en su algoritmo de funcionamiento?",
    "options": [
      "A) Vector de distancia.",
      "B) Estado de enlace (Link-State).",
      "C) Basado en el recuento de saltos únicamente.",
      "D) Protocolo de gateway exterior exclusivamente."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función del Número de Sistema Autónomo (ASN) en BGP?",
    "options": [
      "A) Identificar de forma única a un host dentro de una LAN.",
      "B) Identificar de forma única a una red o grupo de redes bajo una administración común en Internet.",
      "C) Definir la máscara de subred de una interfaz.",
      "D) Establecer la velocidad de los puertos troncales."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se encarga de asignar automáticamente parámetros de red (IP, máscara, DNS) a los hosts en una red convergente?",
    "options": [
      "A) ARP.",
      "B) DHCP.",
      "C) DNS.",
      "D) ICMP."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece el registro \"AAAA\" en un servidor DNS?",
    "options": [
      "A) Permite la resolución de nombres para direcciones IPv4.",
      "B) Permite la resolución de nombres de dominio para direcciones IPv6.",
      "C) Indica la prioridad de los servidores de correo electrónico.",
      "D) Mapea nombres de dominio a direcciones MAC."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué componente de una red GPON se encarga de centralizar el tráfico y gestionar a los usuarios desde la oficina central?",
    "options": [
      "A) ONT (Optical Network Terminal).",
      "B) Splitter óptico.",
      "C) OLT (Optical Line Terminal).",
      "D) Roseta óptica."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué característica técnica define a la fibra óptica bajo la recomendación G.655?",
    "options": [
      "A) Alta sensibilidad a las curvaturas.",
      "B) Dispersión desplazada no nula (NZDSF), optimizada para sistemas DWDM de larga distancia.",
      "C) Núcleo multimodo de 50 micras.",
      "D) Uso exclusivo para redes domésticas FTTH."
    ],
    "correct": 1
  },
  {
    "question": "893. ¿Cuál es la pérdida típica aproximada que introduce un conector de fibra óptica bien instalado?",
    "options": [
      "A) 0.1 a 0.5 dB.",
      "B) 3 a 5 dB.",
      "C) 10 dB.",
      "D) No presenta pérdida."
    ],
    "correct": 0
  },
  {
    "question": "894. ¿Qué parámetro mide la degradación de la señal debido a que diferentes longitudes de onda viajan a distintas velocidades en la fibra?",
    "options": [
      "A) Atenuación.",
      "B) Dispersión cromática.",
      "C) Reflexión total.",
      "D) Impedancia."
    ],
    "correct": 1
  },
  {
    "question": "895. ¿Qué herramienta se utiliza para medir la longitud de una fibra y localizar fallos o cortes mediante el análisis de la reflexión de la luz?",
    "options": [
      "A) Medidor de potencia óptica.",
      "B) OTDR (Optical Time Domain Reflectometer).",
      "C) Fuente de luz visible.",
      "D) Multímetro digital."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa el área bajo la curva de la Densidad Espectral de Potencia (PSD) de una señal?",
    "options": [
      "A) La frecuencia de muestreo.",
      "B) La potencia total de la señal.",
      "C) El número de bits por segundo.",
      "D) El tiempo de propagación."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de modulación digital varía la amplitud de la portadora entre niveles discretos para representar bits?",
    "options": [
      "A) FSK (Frequency Shift Keying).",
      "B) PSK (Phase Shift Keying).",
      "C) ASK (Amplitude Shift Keying).",
      "D) QAM (Quadrature Amplitude Modulation)."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la principal ventaja de la modulación QAM sobre la modulación PSK convencional?",
    "options": [
      "A) Mayor resistencia al ruido térmico.",
      "B) Mayor eficiencia espectral al combinar variaciones de fase y amplitud.",
      "C) Simplicidad extrema en el diseño del hardware.",
      "D) Menor consumo de energía en el transmisor."
    ],
    "correct": 1
  },
  {
    "question": "En el contexto de un canal de comunicación con ruido, ¿qué indica el BER (Bit Error Rate)?",
    "options": [
      "A) La velocidad máxima de transmisión.",
      "B) La probabilidad o tasa de bits que se reciben con error respecto al total transmitido.",
      "C) El ancho de banda disponible en Hertz.",
      "D) La intensidad de la señal de radiofrecuencia."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué sistema se encarga de monitorear el tráfico de red para identificar y bloquear posibles ataques o intrusiones?",
    "options": [
      "A) DHCP server.",
      "B) IDS/IPS (Intrusion Detection/Prevention System).",
      "C) Servidor de archivos.",
      "D) Switch de capa 2 básico."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el riesgo de seguridad conocido como Sniffing en una red LAN?",
    "options": [
      "A) El apagado remoto de los servidores.",
      "B) La interceptación o escucha de tráfico de datos no cifrados para capturar información sensible.",
      "C) El cambio físico de las etiquetas de los cables.",
      "D) La saturación del ancho de banda mediante pings."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando de configuración en un switch Cisco se usa para limitar el acceso a un puerto basándose en la dirección MAC del dispositivo?",
    "options": [
      "A) switchport mode access",
      "B) switchport port-security",
      "C) vlan access-group",
      "D) mac-address restriction"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo es vulnerable a ataques de suplantación si no se protege adecuadamente en redes inalámbricas o cableadas?",
    "options": [
      "A) HTTP.",
      "B) DHCP.",
      "C) FTP.",
      "D) SNMP."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué herramienta recopila y analiza logs de diversos dispositivos de red para detectar eventos de seguridad de forma centralizada?",
    "options": [
      "A) Switch de núcleo.",
      "B) SIEM (Security Information and Event Management).",
      "C) Punto de acceso Wi-Fi.",
      "D) Repetidor de señal."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la velocidad de la luz en el vacío, utilizada para cálculos de propagación de ondas?",
    "options": [
      "A) $3 \\times 10^5$ m/s.",
      "B) $3 \\times 10^8$ m/s. 54",
      "C) $300,000$ km/s.",
      "D) B y C son correctas."
    ],
    "correct": 3
  },
  {
    "question": "¿Qué sucede con la intensidad de la señal inalámbrica (Path Loss) a medida que aumenta la distancia entre el emisor y el receptor?",
    "options": [
      "A) La potencia aumenta linealmente.",
      "B) La potencia disminuye proporcionalmente al cuadrado de la distancia en espacio libre.",
      "C) La señal se vuelve más rápida.",
      "D) No existe variación si el aire está seco."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué modelo de propagación es el más adecuado para predecir pérdidas en entornos urbanos considerando la altura de los edificios?",
    "options": [
      "A) Modelo de Espacio Libre.",
      "B) Modelo Okumura-Hata o COST 231.",
      "C) Modelo de Fresnel.",
      "D) Modelo logarítmico simple."
    ],
    "correct": 1
  },
  {
    "question": "¿Cómo afecta el fenómeno de \"Multipath\" (multitrayectoria) a la recepción de una señal inalámbrica?",
    "options": [
      "A) Mejora la claridad de la señal al recibir más copias.",
      "B) Puede causar interferencia destructiva o desvanecimiento (fading) de la señal.",
      "C) Aumenta el ancho de banda disponible.",
      "D) Cambia automáticamente la frecuencia de transmisión."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué ventaja ofrece la tecnología MIMO (Multiple Input Multiple Output) en redes 4G/5G?",
    "options": [
      "A) Reduce la necesidad de utilizar antenas externas.",
      "B) Aumenta la eficiencia espectral y la tasa de datos al transmitir múltiples flujos espaciales simultáneamente.",
      "C) Elimina por completo el ruido del canal.",
      "D) Permite que la señal atraviese el metal sólido."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el primer paso recomendado ante un problema profesional complejo para garantizar una solución técnica sólida?",
    "options": [
      "A) Implementar la alternativa de menor costo disponible.",
      "B) Definir y analizar el problema identificando causas raíz y restricciones.",
      "C) Consultar únicamente la opinión de un superior.",
      "D) Aplicar una solución estándar sin revisar el contexto."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué actitud define el pensamiento crítico ante resultados técnicos inesperados?",
    "options": [
      "A) Mantener el procedimiento para no alterar el cronograma.",
      "B) Evaluar el procedimiento, cuestionar los supuestos y ajustar las variables involucradas.",
      "C) Justificar los resultados sin revisión adicional.",
      "D) Ocultar el fallo para evitar auditorías."
    ],
    "correct": 1
  },
  {
    "question": "¿Bajo qué principios éticos fundamentales debe regirse el actuar de un ingeniero en telecomunicaciones?",
    "options": [
      "A) Beneficio personal y competitividad.",
      "B) Transparencia, honestidad y responsabilidad social.",
      "C) Cumplimiento ciego de objetivos institucionales.",
      "D) Priorización del ahorro económico sobre la seguridad."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué conducta es apropiada ante un conflicto de interés detectado en un proyecto de la facultad?",
    "options": [
      "A) Proceder con cautela sin mencionarlo.",
      "B) Declararlo formalmente y abstenerse de influir en la decisión.",
      "C) Delegar la decisión en un subordinado de confianza.",
      "D) Resolver el asunto rápidamente para que no sea descubierto."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué implica la \"responsabilidad social\" en el diseño de una infraestructura de red universitaria?",
    "options": [
      "A) Minimizar la inversión sin considerar la calidad.",
      "B) Considerar los impactos de las decisiones técnicas en la comunidad, la inclusión y el medio ambiente.",
      "C) Maximizar la velocidad solo para el área administrativa.",
      "D) Cumplir exclusivamente con las exigencias legales mínimas."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza en Cisco IOS para ver la tabla de enrutamiento IPv4?",
    "options": [
      "A) show routing-table",
      "B) show ip route",
      "C) show protocols",
      "D) display ip route"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando permite visualizar las direcciones MAC aprendidas por un switch y los puertos asociados?",
    "options": [
      "A) show mac-address-table",
      "B) show arp-table",
      "C) show interfaces switchport",
      "D) show cam-table"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué comando se utiliza para guardar los cambios realizados en la configuración actual (running-config) de forma permanente?",
    "options": [
      "A) save config",
      "B) copy running-config startup-config",
      "C) write current",
      "D) que store memory"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando permite verificar la versión del sistema operativo (IOS) y el tiempo el dispositivo ha estado encendido?",
    "options": [
      "A) show status",
      "B) show version",
      "C) show system-info",
      "D) show ios-details"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando muestra un resumen del estado físico y lógico de todas las interfaces, incluyendo su dirección IP?",
    "options": [
      "A) show ip interface brief",
      "B) show interfaces summary",
      "C) show status all",
      "D) show configuration interface"
    ],
    "correct": 0
  },
  {
    "question": "923. ¿Qué comando se utiliza para habilitar una interfaz que se encuentra administrativamente apagada?",
    "options": [
      "A) enable interface",
      "B) no shutdown",
      "C) start up",
      "D) interface on"
    ],
    "correct": 1
  },
  {
    "question": "924. ¿Qué comando permite entrar al modo de configuración privilegiado desde el modo de usuario?",
    "options": [
      "A) configure terminal",
      "B) enable",
      "C) start admin",
      "D) privileged mode"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando muestra el contenido de la configuración que se está ejecutando actualmente en la memoria RAM?",
    "options": [
      "A) show startup-config",
      "B) show running-config",
      "C) show flash",
      "D) show config-in-ram"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza en un router Cisco para anunciar una red pública específica a través del protocolo BGP?",
    "options": [
      "A) router bgp [ASN]",
      "B) neighbor [IP] remote-as [ASN]",
      "C) network [IP] mask [Máscara]",
      "D) show ip bgp summary"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo se encarga de segmentar los datos en paquetes para su envío a través de una red de comunicaciones?",
    "options": [
      "A) DNS",
      "B) DHCP",
      "C) IP (Protocolo de Internet)",
      "D) SMTP"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la función principal del sistema SDN (Redes Definidas por Software)?",
    "options": [
      "A) Aumentar la velocidad física de los cables de cobre.",
      "B) Permitir la administración de redes de manera centralizada y programable.",
      "C) Eliminar la necesidad de utilizar direcciones IP en la LAN.",
      "D) Reemplazar todos los switches por puntos de acceso inalámbricos."
    ],
    "correct": 1
  },
  {
    "question": "En el direccionamiento IPv4, ¿qué define la máscara de subred?",
    "options": [
      "A) El nombre asignado a los dispositivos de la red.",
      "B) Qué parte de la dirección IP corresponde a la red y cuál al host.",
      "C) La velocidad máxima de conexión entre los nodos.",
      "D) El tipo de cifrado utilizado en la transmisión."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué organización es responsable de administrar el registro de direcciones IP para la región de América Latina?",
    "options": [
      "A) ARIN",
      "B) LACNIC",
      "C) RIPE NCC",
      "D) APNIC"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica técnica define a una red convergente?",
    "options": [
      "A) Es una red diseñada exclusivamente para el tráfico de voz.",
      "B) Es una infraestructura que integra servicios de voz, datos y video en una sola plataforma.",
      "C) Es una red que funciona únicamente mediante tecnología satelital.",
      "D) Es una red que no requiere protocolos de capa 3."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza para cambiar el nombre de un dispositivo (Hostname) en la configuración global de Cisco?",
    "options": [
      "A) name [nombre]",
      "B) set-name [nombre]",
      "C) hostname [nombre]",
      "D) device-name [nombre]"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué protocolo permite que un dispositivo obtenga una dirección IP de forma automática al conectarse a la red?",
    "options": [
      "A) DNS",
      "B) ARP",
      "C) DHCP",
      "D) SMTP"
    ],
    "correct": 2
  },
  {
    "question": "En una transmisión inalámbrica, ¿cuál es el fenómeno que ocurre cuando la señal llega por varios caminos al receptor debido a reflexiones?",
    "options": [
      "A) Atenuación por distancia.",
      "B) Multipath (Multitrayectoria).",
      "C) Absorción atmosférica.",
      "D) Refracción total interna."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el rango de bits asignado para el host en una dirección IP con máscara $255.255.255.0$?",
    "options": [
      "A) 8 bits",
      "B) 16 bits",
      "C) 24 bits",
      "D) 32 bits"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué fenómeno físico permite que la luz se mantenga confinada dentro del núcleo de la fibra óptica?",
    "options": [
      "A) Refracción simple.",
      "B) Difracción de onda.",
      "C) Reflexión total interna.",
      "D) Absorción molecular."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de fibra óptica posee un núcleo más grande y se utiliza comúnmente en redes de área local (LAN)?",
    "options": [
      "A) Monomodo",
      "B) Coaxial",
      "C) Multimodo",
      "D) Par trenzado"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la atenuación típica de una fibra óptica monomodo operando en la ventana de 1550 nm?",
    "options": [
      "A) $0.20 dB/km",
      "B) $0.50 dB/km",
      "C) $1.0 dB/km",
      "D) $3.0 dB/km"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué dispositivo pasivo permite dividir la señal óptica de una fibra para servir a múltiples usuarios en una red GPON?",
    "options": [
      "A) OLT (Optical Line Terminal)",
      "B) Router de borde",
      "C) Splitter óptico",
      "D) Switch multicapa"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué recomendación de la UIT-T define a las fibras ópticas insensibles a las curvaturas, ideales para instalaciones FTTH?",
    "options": [
      "A) G.652",
      "B) G.655",
      "C) G.657",
      "D) G.654"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el objetivo principal del protocolo de resolución de direcciones (ARP)?",
    "options": [
      "A) Enviar correos electrónicos a través de la red local.",
      "B) Resolver direcciones IP en direcciones físicas MAC.",
      "C) Traducir nombres de dominio en direcciones IP.",
      "D) Asignar prioridades al tráfico de video."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica matemática permite analizar el espectro de frecuencia de una señal en el tiempo?",
    "options": [
      "A) Transformada de Laplace",
      "B) Transformada de Fourier",
      "C) Derivada parcial",
      "D) Integral de línea"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la tasa de bits por símbolo de una modulación QPSK comparada con BPSK?",
    "options": [
      "A) Transmite la misma cantidad de bits.",
      "B) Transmite el doble de bits por símbolo.",
      "C) Transmite la mitad de los bits.",
      "D) Transmite cuatro veces más bits."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro mide la calidad de una señal digital basándose en la relación entre los bits erróneos y los transmitidos?",
    "options": [
      "A) SNR (Signal to Noise Ratio)",
      "B) BER (Bit Error Rate)",
      "C) Latencia",
      "D) Throughput"
    ],
    "correct": 1
  },
  {
    "question": "Ante el hallazgo de una vulnerabilidad crítica en la red de la facultad, el comportamiento ético del ingeniero es:",
    "options": [
      "A) Ocultar el fallo para evitar sanciones administrativas.",
      "B) Informar con prontitud, asumir la responsabilidad y proponer soluciones.",
      "C) Esperar a que el departamento de TI lo detecte por su cuenta.",
      "D) Publicar la vulnerabilidad en redes sociales para ganar notoriedad."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué implica actuar con integridad en el desarrollo de un proyecto de ingeniería?",
    "options": [
      "A) Adaptar los principios técnicos según la conveniencia del momento.",
      "B) Que las acciones profesionales sean coherentes con los valores éticos públicos.",
      "C) Priorizar la ambición personal sobre el bienestar de la institución.",
      "D) Seguir órdenes de superiores aunque comprometan la seguridad."
    ],
    "correct": 1
  },
  {
    "question": "El principio de sostenibilidad en la ingeniería de telecomunicaciones se refiere a:",
    "options": [
      "A) Maximizar las ganancias económicas sin considerar el entorno.",
      "B) Tomar decisiones que equilibren el progreso económico, social y ambiental.",
      "C) Utilizar siempre el hardware más costoso del mercado.",
      "D) Cumplir únicamente con las leyes básicas de conectividad."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la conducta apropiada de un profesional ante un conflicto de interés en una licitación de equipos?",
    "options": [
      "A) No revelarlo y proceder con la decisión.",
      "B) Declararlo abiertamente y abstenerse de participar en la decisión.",
      "C) Favorecer al proveedor conocido para agilizar el proceso.",
      "D) Delegar la decisión en un subordinado para evitar responsabilidad."
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué es fundamental la confidencialidad de la información laboral incluso tras finalizar el contrato?",
    "options": [
      "A) Para evitar que otros profesionales aprendan de nuestro trabajo.",
      "B) Es un deber ético que protege los activos de información de la organización.",
      "C) Para obligar a la empresa a contratarnos nuevamente.",
      "D) Solo es obligatoria si se recibe un pago adicional por ello."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo es el estándar para la transferencia de documentos de hipertexto en la World Wide Web?",
    "options": [
      "A) SMTP",
      "B) FTP",
      "C) HTTP",
      "D) ARP"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es la función principal del sistema DNS en la arquitectura de red?",
    "options": [
      "A) Asignar direcciones IP a los servidores.",
      "B) Traducir nombres de dominio en direcciones IP.",
      "C) Cifrar la información de los usuarios.",
      "D) Establecer rutas de enrutamiento estático."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se utiliza para el envío y recepción de correos electrónicos?",
    "options": [
      "A) HTTP",
      "B) ARP",
      "C) SMTP",
      "D) DHCP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tipo de transmisión envía un mensaje desde un nodo hacia todos los nodos de la red local?",
    "options": [
      "A) Unicast",
      "B) Multicast",
      "C) Broadcast",
      "D) Anycast"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el objetivo de un filtro de \"coseno elevado\" en un transmisor digital?",
    "options": [
      "A) Aumentar la amplitud de la señal portadora.",
      "B) Minimizar la interferencia intersímbolo (ISI).",
      "C) Cambiar la frecuencia de la señal de voz.",
      "D) Reducir el consumo eléctrico de la antena."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué capa del modelo jerárquico de red se encuentra típicamente en cada aula o laboratorio de una universidad?",
    "options": [
      "A) Núcleo (Core)",
      "B) Distribución",
      "C) Acceso",
      "D) Servicios"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es una ventaja del modelo jerárquico de tres capas en el diseño de redes?",
    "options": [
      "A) Reduce la cantidad de cables necesarios.",
      "B) Facilita la escalabilidad y el mantenimiento de la red.",
      "C) Elimina la necesidad de utilizar firewalls.",
      "D) Permite que todos los equipos funcionen sin direcciones IP."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tipo de switch permite agregar módulos físicos para aumentar la cantidad de puertos disponibles?",
    "options": [
      "A) Switch fijo",
      "B) Switch modular",
      "C) Switch virtual",
      "D) Hub de red"
    ],
    "correct": 1
  },
  {
    "question": "¿En qué capa del modelo jerárquico se aplican típicamente las listas de control de acceso (ACLs) y políticas de enrutamiento?",
    "options": [
      "A) Capa de Núcleo",
      "B) Capa de Acceso",
      "C) Capa de Distribución",
      "D) Capa Física"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué tecnología permite compartir la alimentación eléctrica entre switches Cisco conectados en pila?",
    "options": [
      "A) PoE (Power over Ethernet)",
      "B) StackPower",
      "C) SmartGrid",
      "D) EtherChannel"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza para establecer una contraseña secreta con cifrado fuerte en el modo privilegiado de Cisco?",
    "options": [
      "A) enable password [password]",
      "B) enable secret [password]",
      "C) set-password [password]",
      "D) service password-encryption"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando de diagnóstico muestra el estado físico y lógico de todas las interfaces del router de manera resumida?",
    "options": [
      "A) show interfaces",
      "B) show status interface",
      "C) show ip interface brief",
      "D) show running-config"
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el comando utilizado para guardar la configuración de la RAM a la memoria NVRAM del dispositivo?",
    "options": [
      "A) save configuration",
      "B) write to memory",
      "C) copy running-config startup-config",
      "D) store config"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué comando permite visualizar la tabla de direcciones MAC aprendidas por un switch?",
    "options": [
      "A) show ip route",
      "B) show mac address-table",
      "C) show arp-table",
      "D) show interface status"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando se utiliza para ver la tabla de enrutamiento IP en un router Cisco?",
    "options": [
      "A) show ip protocols",
      "B) show ip route",
      "C) show routing-table",
      "D) show config"
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el tamaño total en bits de una dirección IPv6?",
    "options": [
      "A) 32 bits",
      "B) 64 bits",
      "C) 128 bits",
      "D) 256 bits"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué mecanismo permite que las redes IPv4 e IPv6 coexistan en el mismo dispositivo?",
    "options": [
      "A) NAT (Network Address Translation)",
      "B) Dual Stack (Doble Pila)",
      "C) Encapsulamiento de tramas",
      "D) Subnetting dinámico"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo de enrutamiento exterior se utiliza para intercambiar información entre Sistemas Autónomos (ASN) en Internet?",
    "options": [
      "A) OSPF",
      "B) RIP",
      "C) BGP",
      "D) EIGRP"
    ],
    "correct": 2
  },
  {
    "question": "¿Qué número identifica de manera única a una red administrada por una organización en el protocolo BGP?",
    "options": [
      "A) Dirección IP",
      "B) Dirección MAC",
      "C) Número de Sistema Autónomo (ASN)",
      "D) ID de VLAN"
    ],
    "correct": 2
  },
  {
    "question": "La comunicación asertiva en un equipo de ingeniería se caracteriza por:",
    "options": [
      "A) Aceptar todas las sugerencias de los demás para evitar conflictos.",
      "B) Expresar opiniones y necesidades técnicas de manera clara y respetuosa.",
      "C) Imponer el criterio propio mediante la autoridad administrativa.",
      "D) Utilizar lenguaje técnico complejo para demostrar superioridad."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué acción fomenta la innovación en un departamento de ingeniería según las buenas prácticas?",
    "options": [
      "A) Aplicar soluciones tradicionales sin realizar modificaciones.",
      "B) Proponer y aplicar soluciones nuevas que mejoren los procesos existentes.",
      "C) Evitar cualquier cambio en los procedimientos para reducir riesgos.",
      "D) Seguir estrictamente los manuales de hace diez años."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función del pensamiento divergente en la resolución de problemas técnicos?",
    "options": [
      "A) Buscar la única respuesta correcta disponible en los libros.",
      "B) Generar múltiples ideas, posibilidades y soluciones creativas.",
      "C) Enfocarse únicamente en las críticas a las ideas de los demás.",
      "D) Seguir un camino lógico lineal sin desviaciones."
    ],
    "correct": 1
  },
  {
    "question": "En la comunicación técnica, ¿qué implica la escucha activa?",
    "options": [
      "A) Interrumpir al interlocutor para corregir sus errores inmediatamente.",
      "B) Comprender el mensaje completo y responder de manera adecuada al contexto.",
      "C) Escuchar solo las partes del mensaje que coinciden con nuestro criterio.",
      "D) Evitar el contacto visual durante la conversación técnica."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica debe tener un informe profesional dirigido a la directiva de la facultad?",
    "options": [
      "A) Uso de lenguaje coloquial y abreviaturas comunes.",
      "B) Estilo conciso, estructurado y con excelente ortografía y gramática.",
      "C) Inclusión de información irrelevante para aumentar el volumen del documento.",
      "D) Omisión de conclusiones para que los directivos decidan por sí solos."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función principal de la Capa de Transporte (Capa 4) del modelo OSI?",
    "options": [
      "A) Definir las características eléctricas del medio de transmisión.",
      "B) Proporcionar servicios de comunicación de extremo a extremo y control de flujo.",
      "C) Determinar la ruta física que seguirán los datos a través de los routers.",
      "D) Presentar los datos en un formato que la aplicación pueda entender."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué característica distingue al protocolo TCP frente al protocolo UDP?",
    "options": [
      "A) UDP garantiza que todos los paquetes lleguen en el orden correcto.",
      "B) TCP es un protocolo orientado a la conexión con mecanismos de recuperación de errores.",
      "C) UDP es más lento que TCP debido a la verificación de acuse de recibo.",
      "D) TCP se utiliza exclusivamente para la transmisión de video en tiempo real."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el rango de puertos conocidos (Well-known ports) reservados por la IANA?",
    "options": [
      "A) 0 a 1023",
      "B) 1024 a 49151",
      "C) 49152 a 65535",
      "D) 1 a 100"
    ],
    "correct": 0
  },
  {
    "question": "¿Qué protocolo de la capa de transporte utiliza el servicio DNS para realizar consultas estándar de nombres de dominio?",
    "options": [
      "A) TCP puerto 53",
      "B) UDP puerto 53",
      "C) HTTP puerto 80",
      "D) ICMP"
    ],
    "correct": 1
  },
  {
    "question": "¿Qué comando de Cisco IOS permite verificar si un switch está operando como servidor, cliente o en modo transparente dentro de un dominio VTP?",
    "options": [
      "A) show vtp status",
      "B) show vlan brief",
      "C) show running-config",
      "D) show vtp counters"
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es el propósito del \"VTP Pruning\" en una red de switches?",
    "options": [
      "A) Aumentar el número de VLANs permitidas en un switch.",
      "B) Restringir el tráfico de inundación innecesario de VLANs en los enlaces troncales.",
      "C) Eliminar automáticamente las VLANs que no tienen puertos asignados.",
      "D) Cifrar las contraseñas de gestión de las VLANs."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué tecnología permite combinar hasta 8 enlaces físicos Fast Ethernet o Gigabit Ethernet en un solo enlace lógico para aumentar el ancho de banda?",
    "options": [
      "A) Spanning Tree Protocol (STP).",
      "B) EtherChannel.",
      "C) VLAN Trunking.",
      "D) HSRP."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo de redundancia de primer salto (FHRP) es propiedad de Cisco y permite que dos routers actúen como un único gateway virtual?",
    "options": [
      "A) VRRP.",
      "B) GLBP.",
      "C) HSRP (Hot Standby Router Protocol).",
      "D) ICMP Router Discovery."
    ],
    "correct": 2
  },
  {
    "question": "En una lista de control de acceso (ACL) estándar, ¿qué indica una máscara de wildcard 0.0.0.255?",
    "options": [
      "A) Que se deben ignorar los primeros tres octetos de la dirección IP.",
      "B) Que los primeros tres octetos deben coincidir exactamente y el último puede variar.",
      "C) Que toda la dirección IP debe coincidir exactamente.",
      "D) Que la red tiene una máscara de subred /16."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué representa la \"Ganancia\" de una antena expresada en dBi?",
    "options": [
      "A) La potencia eléctrica total consumida por la antena.",
      "B) La relación de la intensidad de radiación en una dirección dada respecto a una antena isotrópica.",
      "C) La pérdida de señal causada por el cable coaxial.",
      "D) La frecuencia de resonancia del dipolo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es la Zona de Fresnel y por qué es importante en un radioenlace de microondas?",
    "options": [
      "A) Es el área donde se encuentran los routers de núcleo.",
      "B) Es un volumen elipsoidal que debe estar libre de obstáculos para evitar la difracción y pérdida de señal.",
      "C) Es la zona donde la fibra óptica se conecta con la antena.",
      "D) Define la velocidad máxima de los bits en el aire."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro mide la relación entre el voltaje máximo y el voltaje mínimo en una línea de transmisión, indicando qué tan bien está adaptada la antena?",
    "options": [
      "A) SNR.",
      "B) BER.",
      "C) VSWR (ROE - Relación de Onda Estacionaria).",
      "D) RSSI."
    ],
    "correct": 2
  },
  {
    "question": "¿Cuál es el efecto de la \"Polarización\" en las antenas de un radioenlace punto a punto?",
    "options": [
      "A) Determina el color de la señal transmitida.",
      "B) Define la orientación del campo eléctrico de la onda electromagnética; ambas antenas deben tener la misma polarización.",
      "C) Permite que la antena funcione sin conexión a tierra.",
      "D) Aumenta la distancia del enlace sin necesidad de más potencia."
    ],
    "correct": 1
  },
  {
    "question": "¿Cómo se define el \"Margen de Desvanecimiento\" (Fade Margin) en el diseño de un radioenlace?",
    "options": [
      "A) Es la potencia máxima que puede soportar el receptor antes de quemarse.",
      "B) Es la diferencia entre el nivel de señal recibido y el umbral de sensibilidad del receptor.",
      "C) Es la pérdida de potencia causada por el conector de la antena.",
      "D) Es la velocidad de caída de la señal durante la lluvia."
    ],
    "correct": 1
  },
  {
    "question": "En el proceso de digitalización de una señal, ¿en qué consiste la Cuantificación?",
    "options": [
      "A) En tomar muestras de la señal en intervalos de tiempo regulares.",
      "B) En asignar un valor numérico discreto a la amplitud de cada muestra tomada.",
      "C) En aumentar la frecuencia de la portadora.",
      "D) En filtrar el ruido de alta frecuencia."
    ],
    "correct": 1
  },
  {
    "question": "Según la fórmula de capacidad de Shannon, si el ancho de banda de un canal se duplica y el ruido permanece constante, la capacidad de información:",
    "options": [
      "A) Se mantiene igual.",
      "B) Aumenta linealmente con el ancho de banda.",
      "C) Disminuye a la mitad.",
      "D) Se vuelve infinita."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué indica el Diagrama de Ojo respecto al Jitter en una señal digital?",
    "options": [
      "A) El ancho de la apertura horizontal del ojo.",
      "B) El grosor de las líneas en los cruces por cero.",
      "C) La altura total del pulso.",
      "D) El color de la señal en el osciloscopio."
    ],
    "correct": 0
  },
  {
    "question": "¿Cuál es la principal ventaja de utilizar una modulación de espectro ensanchado (como la usada en Wi-Fi o GPS)?",
    "options": [
      "A) Reduce drásticamente el ancho de banda necesario.",
      "B) Proporciona mayor resistencia a las interferencias y mayor seguridad contra intercepciones.",
      "C) Permite que las señales viajen más rápido que la luz.",
      "D) Elimina la necesidad de utilizar antenas."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué componente de un sistema de telecomunicaciones se encarga de recuperar la señal de reloj a partir de los datos recibidos?",
    "options": [
      "A) El amplificador de potencia.",
      "B) El circuito de recuperación de portadora.",
      "C) El sincronizador de símbolos o PLL (Phase-Locked Loop).",
      "D) El codificador de fuente."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué técnica se utiliza en redes ópticas para unir dos fibras de forma permanente mediante un arco eléctrico que funde los núcleos?",
    "options": [
      "A) Empalme mecánico.",
      "B) Conectorización rápida.",
      "C) Empalme por fusión.",
      "D) Pegado con epóxico."
    ],
    "correct": 2
  },
  {
    "question": "¿Qué es la \"Fibra Oscura\" (Dark Fiber)?",
    "options": [
      "A) Fibra óptica que ha sido dañada por el sol.",
      "B) Infraestructura de fibra ya instalada pero que no está siendo utilizada por ningún equipo activo.",
      "C) Un tipo de fibra que absorbe toda la luz y no permite la transmisión.",
      "D) Fibra utilizada exclusivamente para fines militares secretos."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué dispositivo óptico permite amplificar múltiples señales DWDM simultáneamente sin necesidad de convertirlas a señales eléctricas?",
    "options": [
      "A) Transceiver SFP.",
      "B) EDFA (Erbium-Doped Fiber Amplifier).",
      "C) Switch de capa 3.",
      "D) Media Converter."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el propósito del estándar SDH (Jerarquía Digital Síncrona) en las redes de transporte?",
    "options": [
      "A) Asignar direcciones IP a los servidores de la facultad.",
      "B) Proporcionar una estructura estandarizada para el transporte de señales digitales de alta velocidad sobre fibra.",
      "C) Configurar las VLANs en los switches de acceso.",
      "D) Gestionar las contraseñas de los correos institucionales."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué parámetro de la fibra óptica describe la variación del índice de refracción del núcleo en función de la distancia al eje central?",
    "options": [
      "A) Perfil de índice (escalón o gradual).",
      "B) Coeficiente de absorción.",
      "C) Apertura numérica.",
      "D) Radio de curvatura."
    ],
    "correct": 0
  },
  {
    "question": "En el ejercicio de la ingeniería, ¿qué se entiende por Propiedad Intelectual?",
    "options": [
      "A) El derecho de poseer físicamente las computadoras de la universidad.",
      "B) La protección legal sobre las invenciones, diseños, software y creaciones del ingenio humano.",
      "C) La obligación de compartir todas las contraseñas con los colegas.",
      "D) El pago de los impuestos por servicios tecnológicos."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la conducta ética esperada si un ingeniero descubre que un colega está utilizando software sin licencia oficial en los laboratorios de la facultad?",
    "options": [
      "A) Ignorar la situación para no generar conflictos internos.",
      "B) Reportar la situación a la autoridad correspondiente y promover el cumplimiento legal.",
      "C) Utilizar también el software para igualar las condiciones de trabajo.",
      "D) Desinstalar el software en secreto durante la noche."
    ],
    "correct": 1
  },
  {
    "question": "El concepto de Responsabilidad Profesional implica que el ingeniero debe:",
    "options": [
      "A) Asegurar que sus diseños y soluciones prioricen la seguridad y salud del público.",
      "B) Terminar los proyectos lo antes posible, aunque se omitan pruebas de seguridad.",
      "C) Seguir las instrucciones de los superiores, incluso si violan normativas técnicas.",
      "D) Cobrar tarifas por encima del mercado para aumentar el prestigio de la carrera."
    ],
    "correct": 0
  },
  {
    "question": "¿Qué es el Secreto Profesional en el ámbito de las telecomunicaciones?",
    "options": [
      "A) El deber de no revelar información técnica confidencial del empleador o cliente obtenida durante el ejercicio laboral.",
      "B) La práctica de no enseñar a los estudiantes los comandos avanzados de los routers.",
      "C) Guardar bajo llave los manuales de usuario de los switches.",
      "D) No publicar los horarios de mantenimiento de la red."
    ],
    "correct": 0
  },
  {
    "question": "Ante una falla masiva de servicios de internet en la universidad, la comunicación ética hacia la comunidad educativa debe ser:",
    "options": [
      "A) Inexistente, para no generar pánico.",
      "B) Veraz, oportuna y proporcionando tiempos estimados de resolución.",
      "C) Culpar al proveedor externo aunque la falla sea interna.",
      "D) Minimizar la gravedad del problema diciendo que nadie está afectado."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo de señalización es el estándar más utilizado actualmente para establecer, mantener y finalizar sesiones de voz y video sobre IP?",
    "options": [
      "A) H.323.",
      "B) SIP (Session Initiation Protocol).",
      "C) RTP.",
      "D) MGCP."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la función del protocolo RTP (Real-time Transport Protocol)?",
    "options": [
      "A) Resolver nombres de dominio.",
      "B) Transportar los paquetes de datos de audio o video en tiempo real con marcas de tiempo y secuencia.",
      "C) Asignar direcciones IP a los teléfonos.",
      "D) Cifrar la señal de televisión por cable."
    ],
    "correct": 1
  },
  {
    "question": "En VoIP, ¿qué componente se utiliza para compensar el Jitter y asegurar que los paquetes de voz se entreguen de forma fluida?",
    "options": [
      "A) Echo Canceller.",
      "B) Jitter Buffer (Búfer de fluctuación).",
      "C) Transcodificador.",
      "D) Gateway de voz."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el valor máximo recomendado de latencia (one-way) para que una conversación de voz sobre IP se considere de buena calidad?",
    "options": [
      "A) 500 ms.",
      "B) 150 ms.",
      "C) 50 ms.",
      "D) 1000 ms."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué técnica de QoS permite reservar un ancho de banda específico para el tráfico de voz antes de que la comunicación comience?",
    "options": [
      "A) Marcado de paquetes (Marking).",
      "B) RSVP (Resource Reservation Protocol).",
      "C) Clasificación de tráfico.",
      "D) Shaping (Conformación de tráfico)."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es un Ataque de Denegación de Servicio Distribuido (DDoS)?",
    "options": [
      "A) El robo físico de varios routers de la red.",
      "B) El intento de saturar un servidor o red desde múltiples fuentes para dejarlo inaccesible.",
      "C) La adivinanza de una contraseña mediante un diccionario.",
      "D) El envío de correos electrónicos no deseados."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué protocolo se utiliza para la gestión y monitoreo remoto de dispositivos de red (switches, routers, impresoras)?",
    "options": [
      "A) SMTP.",
      "B) SNMP (Simple Network Management Protocol).",
      "C) SSH.",
      "D) Telnet."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la ventaja de utilizar SSH frente a Telnet para administrar un router?",
    "options": [
      "A) SSH es mucho más rápido en la transmisión de comandos.",
      "B) SSH cifra toda la sesión, incluyendo el usuario y la contraseña.",
      "C) SSH no requiere una dirección IP para funcionar.",
      "D) Telnet ha sido prohibido por la IEEE."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué función cumple un HoneyPot en la seguridad de una red de telecomunicaciones?",
    "options": [
      "A) Acelerar el tráfico de las bases de datos.",
      "B) Servir como señuelo para atraer a atacantes y estudiar sus métodos de intrusión.",
      "C) Almacenar copias de seguridad de los correos electrónicos.",
      "D) Filtrar el spam de los servidores de la facultad."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el propósito del protocolo IPsec?",
    "options": [
      "A) Asignar nombres DNS de forma segura.",
      "B) Proporcionar seguridad (autenticación y cifrado) a nivel de la capa de red (IP).",
      "C) Aumentar la velocidad de los enlaces de fibra óptica.",
      "D) Gestionar las VLANs en redes inalámbricas."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es un Hipervisor en el contexto de la computación en la nube?",
    "options": [
      "A) Un monitor de alta resolución para ver el tráfico de red.",
      "B) El software que permite crear y gestionar máquinas virtuales en un servidor físico.",
      "C) El director técnico del centro de datos.",
      "D) Un tipo de cable de red de alta velocidad."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es la principal diferencia entre una Máquina Virtual (VM) y un Contenedor (como Docker)?",
    "options": [
      "A) Los contenedores son más pesados porque incluyen su propio sistema operativo completo.",
      "B) Las máquinas virtuales virtualizan el hardware, mientras que los contenedores virtualizan el sistema operativo.",
      "C) Los contenedores solo funcionan en redes IPv6.",
      "D) No existe diferencia técnica entre ambos."
    ],
    "correct": 1
  },
  {
    "question": "En el modelo de servicios de nube, ¿qué significa SaaS?",
    "options": [
      "A) System as a Service.",
      "B) Software as a Service (Software como Servicio).",
      "C) Security as a Service.",
      "D) Storage as a Service."
    ],
    "correct": 1
  },
  {
    "question": "¿Cuál es el beneficio del Auto-scaling en la infraestructura de red en la nube?",
    "options": [
      "A) Cambiar automáticamente el color de los cables según el tráfico.",
      "B) Ajustar automáticamente la capacidad de recursos (servidores, ancho de banda) según la demanda actual.",
      "C) Reducir la seguridad cuando hay pocos usuarios conectados.",
      "D) Apagar la red durante los fines de semana."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué se entiende por Cloud Híbrida?",
    "options": [
      "A) Una nube que funciona con energía solar y eléctrica.",
      "B) Una combinación de infraestructura de nube privada (on-premises) y servicios de nube pública.",
      "C) Una red que solo permite el acceso a estudiantes y docentes.",
      "D) El uso de dos proveedores de internet diferentes."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué es la Escucha Activa en una reunión de coordinación técnica?",
    "options": [
      "A) Escuchar la radio mientras se configura un switch.",
      "B) Estar atento, comprender el mensaje del interlocutor y dar retroalimentación que demuestre entendimiento.",
      "C) Grabar la reunión para escucharla más tarde.",
      "D) Hablar más fuerte que los demás para ser escuchado."
    ],
    "correct": 1
  },
  {
    "question": "Ante una discrepancia técnica entre dos ingenieros sobre el diseño de una red, la mejor forma de resolverla es:",
    "options": [
      "A) Consultar la decisión con el Rector inmediatamente.",
      "B) Analizar los datos técnicos, realizar pruebas y buscar el consenso basado en criterios de ingeniería.",
      "C) El ingeniero con más años de graduado siempre tiene la razón.",
      "D) Lanzar una moneda para decidir de forma imparcial."
    ],
    "correct": 1
  },
  {
    "question": "¿Por qué es importante el Trabajo en Equipo en la implementación de un centro de datos universitario?",
    "options": [
      "A) Para que la responsabilidad de los errores se reparta entre muchos.",
      "B) Porque permite integrar diferentes especialidades (redes, servidores, electricidad, climatización) para una solución integral.",
      "C) Para terminar el trabajo más rápido y poder salir de la oficina.",
      "D) No es importante, un solo ingeniero experto puede hacerlo todo."
    ],
    "correct": 1
  },
  {
    "question": "¿Qué caracteriza a un informe técnico profesional exitoso?",
    "options": [
      "A) El uso de términos técnicos extremadamente complejos para impresionar al lector.",
      "B) La claridad, concisión, objetividad y el respaldo de datos y gráficas.",
      "C) La extensión del documento (mientras más páginas, mejor).",
      "D) La inclusión de opiniones personales subjetivas sobre los colegas."
    ],
    "correct": 1
  },
  {
    "question": "El compromiso con el Aprendizaje Continuo en ingeniería de telecomunicaciones es necesario porque:",
    "options": [
      "A) Es un requisito legal para mantener el título profesional.",
      "B) La tecnología evoluciona rápidamente y los conocimientos se vuelven obsoletos en poco tiempo.",
      "C) Permite cobrar sueldos más altos cada año.",
      "D) La universidad ofrece cursos gratuitos constantemente."
    ],
    "correct": 1
  }
];