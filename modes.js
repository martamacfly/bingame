// Los juegos del bingo. Cada modo tiene sus textos, sus categorías (icono + color) y sus casillas.
// Para añadir un modo nuevo: copia uno, cambia la clave y añade su estilo en styles.css ([data-mode=clave]).
const MODES={
calle:{
 name:'Bingo callejero',short:'Callejero',icon:'calle',blurb:'Para un paseo por la ciudad',
 kicker:'Paseo por la ciudad',title:'Bingo <em>callejero</em>',
 sub:'Sal a pasear, busca lo que pone tu cartón y táchalo. ¡Gana quien cante bingo primero!',
 theme:'#e8432e',fx:'confetti',fxColors:['#ffd23f','#2546d8','#ffffff','#e8432e','#0f766e'],
 free:'LIBRE',
 play:'Jugar en pareja',
 playText:'Mándale el enlace a tu pareja o a tus amigos. Sin nombre, tendréis el mismo cartón y será una carrera. Si cada uno pone su nombre, cada uno tendrá un cartón distinto.',
 customTitle:'Cartón personalizado',
 customText:'Escribe tus propias casillas, una por línea: cosas de tu barrio, bromas vuestras… Todas salen en tu cartón, y si no llegas a llenarlo se completa con casillas de serie.',
 customPh:'Vecino del 3º regando\nAlguien con camiseta del Córdoba\nBurro o caballo',
 rules:['Elige tamaño: 3×3 para un paseo corto, 5×5 para una tarde entera.','Toca una casilla cuando veas eso por la calle. Si te equivocas, tócala otra vez.','Fila, columna o diagonal completa: ¡línea!','Todo el cartón tachado: ¡BINGO! El que lo canta primero, invita al café.'],
 win:'¡Te toca elegir dónde merendáis!',
 cats:{animal:['animal','#c2410c'],gente:['gente','#2546d8'],ropa:['ropa','#a21caf'],vehiculo:['vehiculo','#0f766e'],calle:['calle','#57534e'],cielo:['cielo','#0284c7'],comida:['helado','#d97706'],raro:['raro','#be123c']},
 items:{
 animal:['Perro con ropa','Perro en un bolso o carrito','Dos perros iguales','Perro salchicha','Gato en una ventana','Paloma comiendo algo raro','Perro con lacito','Perro tirando de su dueño',
  'Perro','Gato','Paloma','Perro grande con dueño pequeño','Gaviota en plena ciudad','Perro con gafas o botas','Gato tomando el sol','Cotorra o loro en un árbol'],
 gente:['Niño con globo','Pareja vestida a juego','Alguien hablando solo con cascos','Abuelo con boina','Alguien corriendo tras el bus','Despedida de soltero/a','Turista con mapa','Alguien bailando en la calle','Señora con carro de la compra','Bebé llorando','Alguien haciéndose un selfie','Músico callejero','Alguien en zapatillas de casa','Alguien con un ramo de flores','Persona disfrazada','Alguien cargando un mueble','Grupo con guía y banderita','Abuelos de la mano',
  'Alguien con paraguas','Niño en patinete','Alguien paseando al perro','Policía','Alguien con mochila','Repartidor con prisa','Alguien que se tropieza','Gemelos','Alguien con un instrumento a cuestas','Novios haciéndose fotos de boda','Alguien leyendo el periódico de papel','Persona con el pelo de colores'],
 ropa:['Calcetines con sandalias','Sombrero llamativo','Camiseta de fútbol','Alguien vestido de un solo color','Gafas de sol en la cabeza','Abrigo de pelo','Chándal completo','Riñonera','Camiseta con frase en inglés','Pijama en la calle','Botas de agua',
  'Gorra','Bufanda','Alguien con traje y corbata','Zapatos de tacón','Ropa con brillos','Camiseta de un grupo de música','Gafas de sol con forma de corazón','Uniforme de colegio','Calcetines de colores distintos'],
 vehiculo:['Coche con la L','Moto de reparto','Coche tuneado','Bici con cesta','Furgoneta de mudanza','Coche mal aparcado','Camión de la basura','Descapotable','Taxi libre','Grúa llevándose un coche','Patinete eléctrico','Coche con pegatinas','Autobús turístico',
  'Autobús','Bici','Moto','Coche rojo','Ambulancia con sirena','Limusina','Coche antiguo','Furgoneta de helados','Bici tándem','Carro de caballos'],
 calle:['Obra con vallas','Alguien leyendo en un banco','Grafiti de un animal','Cartel con faltas','Zapato abandonado','Buzón amarillo','Cola en una tienda','Ropa tendida en un balcón','Bandera en un balcón','Carrito de súper abandonado','Charco enorme','Cartel de se vende','Terraza llena','Fuente','Peluche perdido','Bicicleta sin rueda',
  'Semáforo en rojo','Paso de cebra','Papelera llena','Kiosco','Banco vacío','Escaparate con maniquí','Figura de un gato en un balcón','Cartel de perro perdido','Cabina de teléfono','Puerta pintada de un color chillón'],
 cielo:['Avión en el cielo','Nube con forma de algo','Árbol en flor','Macetas en una ventana','Luna de día','Pájaro en un cable','Hoja gigante',
  'Sol','Nube negra','Dron','Globo escapado en el cielo','Bandada de pájaros','Dos estelas de avión cruzadas'],
 comida:['Alguien con helado','Churrería','Alguien con barra de pan','Puesto de castañas','Café para llevar','Alguien comiendo andando','Bolsa de la panadería','Alguien con pipas',
  'Frutería','Bar con tapas en la barra','Alguien con bolsas del súper','Puesto de fruta en la calle','Food truck','Alguien llevando una tarta'],
 raro:['Estatua humana','Alguien empujando un coche','Animal exótico de paseo','Alguien con loro o hurón','Coche lleno de globos','Algo de otra época',
  'Alguien paseando a un conejo','Sofá abandonado en la calle','Alguien en monociclo','Cosplay completo','Rodaje de una película o anuncio','Alguien con un gato al hombro','Árbol con algo colgado','Declaración de amor en una pared']
 }
},
navidad:{
 name:'Bingo de la cena de Navidad',short:'Cena de Navidad',icon:'campana',blurb:'Frases de la familia y líos en la mesa',
 kicker:'Nochebuena · Navidad',title:'Bingo de la <em>cena</em>',
 sub:'Tacha lo que pasa en la mesa y lo que dice la familia. Quien cante bingo primero <b>se libra de fregar</b>.',
 theme:'#0f2e23',fx:'snow',fxColors:['#ffffff','#ffffff','#d9ac4f','#e5484d','#46b17b'],
 free:'¡Feliz Navidad!',
 play:'Jugar entre primos',
 playText:'Todos jugáis en la misma <b>mesa</b>, pero cada uno con su nombre tiene un cartón distinto. Mándales el enlace, que pongan su nombre y a vigilar a la familia.',
 customTitle:'Frases de vuestra familia',
 customText:'Cada familia tiene sus clásicos: el tío que saca la guitarra, la anécdota de cada año… Escribidlos aquí, uno por línea. Al compartir el enlace, los primos reciben estas mismas frases repartidas en sus cartones.',
 customPh:'El tío Paco saca la guitarra\nLa abuela dice que no ha cocinado nada\nAlguien cuenta lo del coche en la boda',
 rules:['Cada primo abre el enlace en su móvil y pone su nombre.','Cuando alguien de la mesa diga o haga lo de una casilla, se tacha. Si te equivocas, tócala otra vez.','La primera fila, columna o diagonal completa se canta: «¡Línea!». En voz baja, que no se enteren los mayores.','Cartón entero: ¡BINGO! Quien lo cante primero se libra de fregar.','Prohibido provocar las frases. Si hay dudas, decide la mesa de los primos.'],
 win:'Hoy te libras de fregar: que friegue el resto de la mesa.',
 cats:{dice:['dice','#b3202a'],comida:['cubiertos','#b45309'],mesa:['copa','#7e22ce'],tele:['tele','#0369a1'],familia:['familia','#15803d'],lio:['rayo','#c2410c'],sofa:['luna','#475569'],tradicion:['campana','#a16207']},
 items:{
 dice:['«¿Y tú para cuándo novio/a?»','«¡Cómo has crecido!»','«Estás más delgado/a»','«Estás más gordo/a»','«¿Para cuándo la boda?»','«¿Para cuándo el niño?»','«Ni machismo ni feminismo»','«Come, que no has comido nada»','«En mis tiempos…»','«¿Y los estudios qué tal?»',
  '«Este año no compramos tanto»','«Yo turrón no quiero» (y come)','«Esto antes no pasaba»','«¿Quién quiere más?»','«Llévate un táper»','«Apaga la tele, que estamos comiendo»',
  '«Qué rico está todo»','«Hay comida para un regimiento»','«El año que viene lo hacemos en tu casa»','«Ya no hay Navidades como las de antes»','«¿Y el trabajo, bien?»','«Tu primo ya se ha comprado un piso»',
  '«¡Feliz Navidad!»','«¿Quién quiere vino?»','«Pásame la sal»','«Qué frío hace»','«Tú no has cambiado nada»','«Esto lo hacía tu abuela»','«Yo es que no tengo hambre»','«Mañana, a dieta»'],
 comida:['Sobran langostinos','Alguien se quema con la sopa','El asado tarda más de lo previsto','Pelea por el último trozo','Alguien pela gambas con cuchillo y tenedor',
  'Mancha en el mantel bueno','Alguien no prueba nada «porque está a dieta»','Turrón duro que no hay quien parta','Sale el mismo postre de todos los años','Alguien repite tres veces','Se acaba el pan',
  'Jamón','Gambas o langostinos','Polvorones','Cava','Alguien se mancha la camisa','Postre que nadie sabe qué es','Sale un plato quemado'],
 mesa:['Brindis que nadie escucha','Alguien da golpecitos a la copa','Se rompe una copa o un plato','Alguien pide silencio y no lo consigue','Faltan sillas',
  'Mesa supletoria para los primos','Alguien se sienta en el sitio de otro','Se brinda dos veces',
  'Servilletas de Navidad','Velas encendidas','Se cae un tenedor al suelo','Alguien come de pie','Mesa con dos alturas'],
 tele:['Videollamada con quien no ha venido','Foto de grupo que hay que repetir','Alguien con el móvil en la mesa','Audio de WhatsApp a todo volumen',
  'Llega una felicitación en cadena','El abuelo no sabe colgar la videollamada','Alguien pone la tele «solo un momento»','Alguien sube una historia de la cena',
  'Anuncio de turrón','Alguien enseña un vídeo del móvil','Película de Navidad en la tele','Alguien graba a todos cantando','Salta la luz'],
 familia:['Alguien llega tarde','Anécdota de siempre contada otra vez','Se habla de un familiar que no está','Alguien llora de emoción','Comparan a dos primos',
  'Niño debajo de la mesa','El perro pidiendo comida','Alguien se ofrece a fregar y no le dejan','Jersey navideño','Gorro de Papá Noel','Alguien saca fotos viejas','Alguien sale a tomar el aire',
  'Abrazo largo','Beso de abuela que deja marca','Alguien trae a su pareja nueva','Niño con juguete nuevo','Alguien pide la contraseña del wifi','Gato subido al árbol','Se cae el belén o el árbol','Alguien se equivoca de nombre'],
 lio:['Sale la política','Alguien dice «no vamos a hablar de política»','Discusión por fútbol','Se habla del precio de la vivienda','Alguien defiende una teoría rara',
  'Alguien que lo sabe todo de todo','Debate sobre a qué hora se cenaba antes','Alguien se ofende por una broma',
  'Discusión por la calefacción','Alguien corrige a otro','Pelea por quién friega','Debate de tortilla con o sin cebolla','Alguien explica algo que no sabe hacer'],
 sofa:['Alguien se duerme en el sofá','Alguien se desabrocha el pantalón','Alguien dice «no puedo más» y sigue','Sacan la baraja o el parchís','Alguien bosteza sin disimulo','Se habla del cansancio del día',
  'Alguien con manta','Alguien se quita los zapatos','Ronquido','Se pierde el mando de la tele','Siesta con la tele puesta'],
 tradicion:['Se cantan villancicos','Sale la pandereta o la zambomba','Alguien canta desafinando con ganas','Se comenta el árbol o el belén','Se pone el discurso en la tele','Alguien habla de la lotería',
  'Amigo invisible','Regalo con papel brillante','Calcetines de regalo','Alguien disfrazado de Papá Noel o Rey Mago','Se encienden las luces del árbol','Alguien toca la guitarra','Bailan en el salón']
 }
},
coche:{
 name:'Bingo del viaje en coche',short:'Viaje en coche',icon:'vehiculo',blurb:'Kilómetros de carretera y «¿cuánto queda?»',
 kicker:'Carretera y manta',title:'Bingo del <em>viaje</em>',
 sub:'Mira por la ventanilla y escucha lo que se dice dentro del coche. Quien cante bingo primero <b>elige la música</b> el resto del viaje.',
 theme:'#1d2430',fx:'confetti',fxColors:['#f5c400','#ffffff','#0f7a43','#f97316','#38bdf8'],
 free:'Área de descanso',
 play:'Jugar en el coche',
 playText:'Pasa el enlace a los del asiento de atrás. Sin nombre, todos tenéis el mismo cartón y gana quien vea las cosas antes. Si cada uno pone su nombre, cada uno tendrá un cartón distinto.',
 customTitle:'Casillas de vuestro viaje',
 customText:'¿Vais a un sitio concreto? Escribid lo que sabéis que vais a ver o a oír, una casilla por línea. Viajan dentro del enlace al compartirlo.',
 customPh:'Ver el cartel de Burgos\nPapá dice «esto me lo conozco»\nParada en el bar de siempre',
 rules:['El conductor no juega: bastante tiene con conducir.','Toca una casilla cuando la veas o la oigas. Si te equivocas, tócala otra vez.','Fila, columna o diagonal completa: ¡línea!','Cartón completo: ¡BINGO! Quien lo cante primero elige la música.','Lo que se ve desde el otro lado del coche también vale.'],
 win:'Te has ganado elegir la música hasta llegar.',
 cats:{frases:['dice','#c2410c'],carretera:['senal','#b45309'],vehiculos:['vehiculo','#0f766e'],paisaje:['montana','#15803d'],parada:['gasolina','#2546d8'],raro:['raro','#be123c']},
 items:{
 frases:['«¿Cuánto queda?»','«Tengo pis»','«Me mareo»','«Bajad la música»','«Esa canción otra vez no»','«Por aquí no era»','«El GPS dice otra cosa»','«¿Paramos a comer?»','«Yo aquí ya he estado»','«¡Que no me toques!»','«No hay cobertura»','«Pon el aire»','«Tengo hambre»','«Mira, mira, ¡ahí!» (y ya ha pasado)','«¿Quién ha traído agua?»',
  '«¿Habéis cerrado la casa?»','«Ponte el cinturón»','«No toques eso»','«Ya casi estamos»','«¿Alguien ha cogido el cargador?»','«Mira qué vistas»','«Échate una siesta»','«Esta salida no, la siguiente»'],
 carretera:['Radar','Peaje','Túnel largo','Rotonda con escultura rara','Señal de curva peligrosa','Señal de animales sueltos','Obras en la carretera','Atasco','Puente sobre un río','Pueblo con nombre gracioso','Cartel de bienvenida a otra provincia','Toro gigante en una colina','Cartel de «cambio de sentido»','Carretera recta hasta el horizonte',
  'Gasolinera','Puente','Señal de stop','Curva cerrada','Cartel de restaurante con foto','Carretera de montaña con curvas','Paso a nivel','Cartel escrito en otro idioma'],
 vehiculos:['Caravana o autocaravana','Camión de animales','Coche con bicis en el techo','Coche de autoescuela','Tractor','Coche de otro país','Coche cargado hasta arriba','Guardia Civil de tráfico','Camión que lleva coches','Matrícula capicúa','Coche igual que el nuestro','Moto con dos personas','Ambulancia',
  'Coche blanco','Coche rojo','Camión','Moto','Autobús','Coche eléctrico cargando','Coche de boda','Camión cisterna','Coche clásico','Vehículo militar','Coche fúnebre'],
 paisaje:['Vacas','Ovejas','Caballos','Molinos de viento','Castillo','Campo de girasoles','Embalse','Nieve en las montañas','Arcoíris','Nido de cigüeña','Olivos hasta donde alcanza la vista','Viñedos','Mar a lo lejos',
  'Árboles','Río','Montaña','Casa abandonada','Pueblo en lo alto de un cerro','Ermita','Burro','Cabra en una roca','Placas solares','Avioneta fumigando'],
 parada:['Área de servicio','Bocadillo en el coche','Alguien se duerme','Cola para el baño','Alguien compra algo raro en la gasolinera','Llenar el depósito','Foto en un mirador','Cantar todos juntos','Discusión por la música','Se derrama algo en el coche','Alguien se olvida algo en la parada',
  'Comprar agua','Estirar las piernas','Pis en el campo','Café de máquina','Alguien se pierde en el área de servicio','Comprar un recuerdo hortera'],
 raro:['Algo atado en el techo de un coche','Persona haciendo autostop','Animal en el arcén','Coche lleno de pegatinas','Alguien saluda desde otro coche','Coche con un muñeco en la ventana',
  'Ciclistas en grupo','Peregrinos andando','Remolque con una barca','Casa construida a medias','Rebaño cruzando la carretera','Coche con una puerta de otro color','Coche con adornos de Navidad fuera de temporada']
 }
},
aeropuerto:{
 name:'Bingo del aeropuerto',short:'En el aeropuerto',icon:'avion',blurb:'Colas, maletas y aplausos al aterrizar',
 kicker:'Puerta de embarque',title:'Bingo del <em>aeropuerto</em>',
 sub:'Desde la cola de facturación hasta el aterrizaje, tacha lo que veas y oigas. Quien cante bingo primero <b>elige ventanilla</b> en el próximo vuelo.',
 theme:'#121826',fx:'confetti',fxColors:['#ffc72c','#ffffff','#5aa9ff','#ff6b6b','#1d4ed8'],
 free:'¡A volar!',
 play:'Jugar en la puerta de embarque',
 playText:'Pasa el enlace a quien viaje contigo. Sin nombre, tenéis el mismo cartón y gana quien esté más atento. Si cada uno pone su nombre, cada uno tendrá un cartón distinto. Una vez abierto, funciona también en modo avión.',
 customTitle:'Casillas de vuestro viaje',
 customText:'Cada viaje tiene lo suyo: el destino, la aerolínea, quien siempre llega con el tiempo justo… Escribidlo aquí, una casilla por línea.',
 customPh:'Mamá pregunta tres veces por los pasaportes\nAlguien compra un imán en el duty free\nEl vuelo sale por la puerta más lejana',
 rules:['Elige tamaño: 3×3 para un vuelo corto, 5×5 para una escala larga.','Toca una casilla cuando la veas o la oigas en el aeropuerto o en el avión. Si te equivocas, tócala otra vez.','Fila, columna o diagonal completa: ¡línea!','Cartón completo: ¡BINGO! Quien lo cante primero elige ventanilla en el próximo vuelo.'],
 win:'En el próximo vuelo, la ventanilla es tuya.',
 cats:{seguridad:['escudo','#0f766e'],equipaje:['maleta','#9a5b1e'],esperas:['reloj','#be123c'],gente:['gente','#7c3aed'],aire:['cielo','#2563eb'],frases:['dice','#c2410c']},
 items:{
 seguridad:['Alguien pita en el arco de seguridad','Botella de agua confiscada','Alguien se descalza en el control','Bandeja llena de cosas','Portátil fuera de la mochila','Líquidos en bolsita','Alguien se olvidó las llaves en el bolsillo','Registro de mochila','Cola de seguridad interminable','Alguien vuelve a pasar por el arco','Cinturón en la bandeja',
  'Enseñar la tarjeta de embarque','Escáner corporal','Perro de seguridad','Alguien sujetándose el pantalón sin cinturón','Alguien se bebe el agua de un trago antes del control'],
 equipaje:['Maleta que pesa demasiado','Alguien pasa cosas de una maleta a otra en el suelo','Maleta igual que la tuya','Maleta con cinta de colores','Cinta de equipaje que no arranca','Tu maleta sale la última','Maleta que no cabe en el compartimento','Bolsa de mano que es una maleta','Alguien con tres capas de ropa para no facturar','Funda de guitarra o tabla de surf','Carrito de equipaje rebelde','Maleta envuelta en plástico',
  'Maleta negra','Maleta de color chillón','Mochila enorme','Etiqueta de equipaje de otro viaje','Maleta con pegatinas','Alguien sentado encima de la maleta para cerrarla','Equipaje especial: bici, silla o caja enorme'],
 esperas:['Vuelo retrasado','Cambio de puerta de embarque','Cola para embarcar antes de que llamen','Alguien corriendo por la terminal','Alguien durmiendo en el suelo','Gente rodeando el único enchufe','Alguien mira la pantalla de salidas mil veces','Café carísimo','Bocadillo a precio de oro','Alguien probando perfumes en el duty free','El wifi del aeropuerto no va','Videollamada a gritos',
  'Panel de salidas','Alguien cargando el móvil','Cola en el baño','Alguien jugando a la consola','Vuelo cancelado','Alguien durmiendo en tres sillas'],
 gente:['Despedida con lágrimas','Reencuentro con cartel de bienvenida','Chófer con un cartel y un nombre','Grupo de despedida de soltero','Almohada de viaje al cuello','Gafas de sol dentro de la terminal','Tripulación desfilando con sus maletas','Niño subido a una maleta con ruedas','Alguien con sombrero de su viaje','Alguien en pijama','Mascota en transportín',
  'Piloto','Azafata o azafato','Familia con niños pequeños','Alguien en traje con prisa','Equipo deportivo viajando junto','Famoso o alguien que lo parece','Persona disfrazada','Monja o cura'],
 aire:['Aplauso al aterrizar','Alguien se levanta antes de que se apague la señal','Turbulencias','Bebé llorando','Patada en el respaldo','Pelea por el reposabrazos','Alguien reclina el asiento a tope','El carrito de bebidas bloquea el pasillo','Alguien se duerme antes de despegar','Nubes por la ventanilla','Se taponan los oídos','Cola para el baño del avión',
  'Ala del avión por la ventanilla','Demostración de seguridad','Carrito de comida','Ves una ciudad desde arriba','Alguien pide una manta','Arcoíris desde el avión','Alguien ve una peli entera'],
 frases:['«Último aviso para el pasajero…»','«¿Es esta nuestra puerta?»','«Embarcamos por la parte trasera»','«Pongan sus dispositivos en modo avión»','«¿Llevas los pasaportes?»','«¿Ventanilla o pasillo?»','«Les habla el comandante»','«Bienvenidos a…»','«No me cabe la maleta»','«¿Cuánto falta para embarcar?»','«Vamos con un poco de retraso»','«Tripulación, puertas en automático»',
  '«Buen viaje»','«Tarjetas de embarque en la mano»','«¿Agua o zumo?»','«Hemos aterrizado»','«Abróchense los cinturones»','«¿Has puesto el móvil en modo avión?»']
 }
},
playa:{
 name:'Bingo de la playa',short:'En la playa',icon:'sombrilla',blurb:'Sombrillas, chanclas y cocos fresquitos',
 kicker:'Día de playa',title:'Bingo de la <em>playa</em>',
 sub:'Desde la toalla, tacha lo que ves en la arena y en el agua. Quien cante bingo primero <b>no carga con la nevera</b> a la vuelta.',
 theme:'#0b8fa8',fx:'confetti',fxColors:['#ffd166','#ffffff','#ff6b6b','#06b6d4','#f4a261'],
 free:'¡Al agua!',
 play:'Jugar en la toalla',
 playText:'Pasa el enlace a tu grupo. Sin nombre, tenéis el mismo cartón y gana quien tenga mejor vista. Si cada uno pone su nombre, cada uno tendrá un cartón distinto.',
 customTitle:'Casillas de vuestra playa',
 customText:'Cada playa tiene lo suyo: el vendedor de siempre, el chiringuito, la roca de los saltos… Escribidlo aquí, una casilla por línea.',
 customPh:'El señor de los cocos pasa dos veces\nAlguien salta desde la roca\nCola en el chiringuito Pepe',
 rules:['Elige tamaño: 3×3 para una mañana, 5×5 para todo el día.','Toca una casilla cuando veas eso en la playa. Si te equivocas, tócala otra vez.','Fila, columna o diagonal completa: ¡línea!','Cartón completo: ¡BINGO! Quien lo cante primero no carga con la nevera.'],
 win:'A la vuelta, que otro cargue con la nevera.',
 cats:{gente:['gente','#2546d8'],mar:['ola','#0284c7'],cosas:['sombrilla','#be123c'],comida:['helado','#d97706'],cielo:['sol','#ca8a04'],frases:['dice','#c2410c']},
 items:{
 gente:['Alguien rojo como una gamba','Bañador muy pequeño','Alguien enterrado en la arena','Niño llorando por la arena','Pareja haciéndose fotos','Alguien durmiendo la siesta','Gente jugando a las palas','Alguien leyendo un libro gordo','Sombrero de paja enorme','Alguien haciendo yoga','Alguien con detector de metales','Socorrista silbando','Chanclas con calcetines','Bebé con gorrito','Toalla de un equipo de fútbol',
  'Alguien con gorra','Niño con cubo','Alguien nadando','Gente jugando al fútbol','Abuelos en sillas plegables','Alguien echándose crema','Alguien con aletas por la arena','Tatuaje enorme','Alguien corriendo por la orilla','Grupo cantando con guitarra','Alguien que llega a las ocho de la mañana a coger sitio'],
 mar:['Bandera amarilla','Bandera roja','Medusa','Ola que moja una toalla','Alguien en paddle surf','Moto de agua','Barco a lo lejos','Alguien con gafas de buceo','Pez','Cangrejo','Alguien que no se mete porque está fría','Flotador que se lleva el viento',
  'Ola grande','Alguien en kayak','Velero','Concha','Alga en el pie','Piedra con forma rara','Delfín','Alguien haciendo surf','Barco pirata turístico','Botella flotando'],
 cosas:['Sombrilla volando','Nevera portátil','Castillo de arena','Flotador con forma de animal','Pelota de playa','Toalla gigante','Altavoz con música','Cometa','Hamaca de alquiler','Cubo y pala olvidados','Chancla perdida',
  'Toalla de rayas','Silla plegable','Crema solar','Libro','Radio a pilas','Tienda de campaña de playa','Bandera de un país en la sombrilla','Agujero enorme en la arena','Ducha de la playa'],
 comida:['Vendedor de cocos o mojitos','Bocadillo con arena','Sandía','Helado derritiéndose','Alguien comiendo pipas','Tortilla en un táper','Chiringuito lleno','Alguien con una bebida fría',
  'Botella de agua','Fruta','Patatas fritas','Paella en la arena','Bocadillo de tortilla','Polo de hielo','Alguien comiendo con las manos llenas de arena'],
 cielo:['Avioneta con publicidad','Gaviota robando comida','Puesta de sol','Nube con forma de algo','Helicóptero','Viento que lo levanta todo',
  'Sol','Nube','Gaviota','Avión','Parapente','Luna'],
 frases:['«El agua está buenísima» (y está helada)','«Échate crema»','«Espera a hacer la digestión»','«¿Quién vigila las cosas?»','«Me he quemado»','«Una ola más y salimos»','«¿Dónde está la sombrilla?»','«Ya hay que irse»',
  '«¿Vamos al agua?»','«Qué calor»','«Tengo arena en todos lados»','«Pásame la toalla»','«Ponte la camiseta»','«No te alejes»','«Un helado, porfa»']
 }
},
oficina:{
 name:'Bingo de la oficina',short:'En la oficina',icon:'maletin',blurb:'Reuniones, correos y la máquina de café',
 kicker:'De lunes a viernes',title:'Bingo de la <em>oficina</em>',
 sub:'Tacha lo que pasa entre reuniones, correos y la máquina de café. Quien cante bingo primero <b>se libra de la próxima reunión</b>.',
 theme:'#1e3a5f',fx:'confetti',fxColors:['#ffe066','#ff9fb2','#8fe3c1','#9cc9ff','#ffffff'],
 free:'¡Café!',
 play:'Jugar con los compis',
 playText:'Pasa el enlace por el chat del equipo. Sin nombre, tenéis el mismo cartón y gana quien esté más atento. Si cada uno pone su nombre, cada uno tendrá un cartón distinto.',
 customTitle:'Casillas de vuestra oficina',
 customText:'Cada oficina tiene lo suyo: la sala que nunca está libre, la impresora con nombre propio, la frase favorita del equipo… Escribidlo aquí, una casilla por línea.',
 customPh:'Alguien pide la sala grande\nSe acaban las cápsulas de café\nAlguien dice «sinergia»',
 rules:['Elige tamaño: 3×3 para una mañana, 5×5 para toda la semana.','Toca una casilla cuando pase en la oficina o en la videollamada. Si te equivocas, tócala otra vez.','Fila, columna o diagonal completa: ¡línea!','Cartón completo: ¡BINGO! Quien lo cante primero se libra de la próxima reunión.'],
 win:'Te libras de la próxima reunión (o, como mínimo, de tomar las notas).',
 cats:{reuniones:['calendario','#2563eb'],tecnologia:['portatil','#0f766e'],cafe:['taza','#9a5b1e'],compis:['gente','#7c3aed'],correo:['correo','#be123c'],frases:['dice','#c2410c']},
 items:{
 reuniones:['Reunión que podría haber sido un correo','Alguien habla con el micro silenciado','«¿Se ve mi pantalla?»','La reunión empieza tarde','La reunión se alarga','Alguien con la cámara apagada','Sale un perro o un gato en la videollamada','Alguien comparte la pantalla equivocada','Eco en la llamada','Silencio incómodo tras «¿Alguna pregunta?»','Se convoca otra reunión para hablar de esta','Alguien se conecta desde el coche','Sala ocupada sin reserva',
  'Alguien llega tarde a la reunión','Alguien toma notas','Pizarra llena','Reunión de pie','Alguien come durante la videollamada','Fondo virtual raro','Se le congela la imagen a alguien','Alguien se sale de la reunión sin querer'],
 tecnologia:['La impresora no funciona','Atasco de papel','Se cae el wifi','Alguien no encuentra su cargador','Actualización obligatoria en mal momento','Contraseña caducada','Alguien llama a informática','El proyector no detecta el portátil','El ordenador se reinicia solo','Pantalla con cuarenta pestañas abiertas','Alguien escribe con el Bloq Mayús puesto','Ratón sin pilas',
  'Portátil','Alguien con dos pantallas','Teclado ruidoso','Cable que no llega','Se acaba la batería','Alguien imprime en color sin querer','Pantallazo azul','Alguien graba la reunión'],
 cafe:['Cola en la máquina de café','Cola para el microondas','Olor a pescado en el microondas','Alguien trae dulces','Tarta de cumpleaños','Se acaba el café','Taza sin fregar en el fregadero','Alguien usa tu taza','Algo misterioso en la nevera','Alguien vuelve con un café enorme','Táper con nombre y amenaza',
  'Café','Botella de agua','Fruta en la mesa','Galletas de alguien','Microondas pitando','Té','Alguien con dos cafés a la vez','Tarta de alguien que no conoces'],
 compis:['Alguien llega con prisas','Compañero con cascos que no oye nada','Pelea por el aire acondicionado','Alguien con chaqueta en agosto','Planta medio muerta','Alguien habla por teléfono muy alto','Alguien come en su mesa','Persona nueva buscando el baño','Silla que chirría','Alguien se estira en la silla','Alguien bosteza en una reunión','Compi que se va justo a su hora',
  'Alguien con cascos','Alguien con sudadera','Planta en la mesa','Foto familiar en la mesa','Alguien que trae a su perro','Alguien haciendo estiramientos','Mesa súper ordenada','Mesa llena de papeles','Pósits por todas partes','Bici o patinete dentro de la oficina'],
 correo:['Alguien pulsa «Responder a todos»','Correo sin el adjunto','«Te reenvío el correo»','Mensaje que solo dice «¿Tienes un minuto?»','Alguien te escribe teniéndote al lado','Correo enviado el viernes por la tarde','Respuesta automática de vacaciones','Chat con 40 mensajes sin leer','Asunto «URGENTE» en mayúsculas','Alguien contesta solo con un pulgar',
  'Correo con un emoji','Correo que empieza «Espero que estés bien»','Aviso del calendario','Alguien firma «Saludos cordiales»','Encuesta interna','Correo de hace un año sin contestar'],
 frases:['«Lo hablamos luego»','«Te pongo en copia»','«Vamos a darle una vuelta»','«¿Lo tienes para ayer?»','«Esto es un quick win»','«Ponemos una reunión»','«Hay que alinearse»','«Ya es casi viernes»','«¿Quién se ha comido mi yogur?»','«Lo vemos la semana que viene»','«Llevo toda la mañana de reuniones»','«¿Me oís? ¿Me oís ahora?»',
  '«Buenos días»','«¿Comemos?»','«¡Qué frío hace aquí!»','«Te lo mando por correo»','«Lo apunto»','«Se me ha olvidado»','«¿Esto quién lo lleva?»','«Vuelvo en cinco minutos»']
 }
}
};

// Casillas que solo tienen sentido en ciertas épocas o a ciertas horas. Al crear una partida,
// las que no encajan con el mes y la hora de ese momento no salen en el cartón (ver CUANDO en app.js).
// Se escriben las etiquetas separadas por espacios y tienen que cumplirse todas:
//  dia, noche · invierno (nov–mar), frio (oct–abr), primavera (mar–may), calor (may–oct), verano (jun–sep),
//  curso (sep–jun, hay colegio), navidad (dic–ene), nonavidad (feb–nov).
// El tiempo que hace (lluvia, sol…) no se sabe: para eso está «Cambiar casilla».
MODES.calle.when={
 'Gato en una ventana':'dia','Gato tomando el sol':'dia','Cotorra o loro en un árbol':'dia','Perro con ropa':'frio','Perro con gafas o botas':'frio',
 'Niño con globo':'dia','Niño en patinete':'dia','Turista con mapa':'dia','Grupo con guía y banderita':'dia','Novios haciéndose fotos de boda':'dia',
 'Alguien leyendo el periódico de papel':'dia','Señora con carro de la compra':'dia','Abuelos de la mano':'dia','Uniforme de colegio':'curso dia',
 'Calcetines con sandalias':'calor','Abrigo de pelo':'invierno','Bufanda':'frio','Botas de agua':'frio','Gafas de sol en la cabeza':'dia','Gafas de sol con forma de corazón':'dia',
 'Descapotable':'calor','Furgoneta de helados':'verano dia','Autobús turístico':'dia','Bici con cesta':'dia','Bici tándem':'dia','Carro de caballos':'dia',
 'Alguien leyendo en un banco':'dia','Ropa tendida en un balcón':'dia','Terraza llena':'calor','Kiosco':'dia','Cola en una tienda':'dia','Cartel con faltas':'dia','Figura de un gato en un balcón':'dia',
 'Nube con forma de algo':'dia','Árbol en flor':'primavera dia','Luna de día':'dia','Pájaro en un cable':'dia','Sol':'dia','Dron':'dia','Globo escapado en el cielo':'dia',
 'Bandada de pájaros':'dia','Dos estelas de avión cruzadas':'dia','Hoja gigante':'frio',
 'Alguien con helado':'calor','Puesto de castañas':'invierno','Alguien con barra de pan':'dia','Bolsa de la panadería':'dia','Café para llevar':'dia','Churrería':'dia',
 'Frutería':'dia','Puesto de fruta en la calle':'dia','Estatua humana':'dia','Alguien paseando a un conejo':'dia'
};
MODES.coche.when={
 '«Pon el aire»':'calor','«Mira qué vistas»':'dia','Toro gigante en una colina':'dia','Carretera recta hasta el horizonte':'dia','Puente sobre un río':'dia',
 'Carretera de montaña con curvas':'dia','Tractor':'dia','Coche de boda':'dia','Coche con bicis en el techo':'dia','Avioneta fumigando':'calor dia',
 'Vacas':'dia','Ovejas':'dia','Caballos':'dia','Molinos de viento':'dia','Castillo':'dia','Campo de girasoles':'verano dia','Embalse':'dia','Nieve en las montañas':'frio dia',
 'Arcoíris':'dia','Nido de cigüeña':'dia','Olivos hasta donde alcanza la vista':'dia','Viñedos':'dia','Mar a lo lejos':'dia','Árboles':'dia','Río':'dia','Montaña':'dia',
 'Casa abandonada':'dia','Pueblo en lo alto de un cerro':'dia','Ermita':'dia','Burro':'dia','Cabra en una roca':'dia','Placas solares':'dia','Casa construida a medias':'dia',
 'Foto en un mirador':'dia','Persona haciendo autostop':'dia','Animal en el arcén':'dia','Alguien saluda desde otro coche':'dia','Ciclistas en grupo':'dia',
 'Peregrinos andando':'dia','Rebaño cruzando la carretera':'dia','Coche con adornos de Navidad fuera de temporada':'nonavidad'
};
MODES.aeropuerto.when={
 'Nubes por la ventanilla':'dia','Arcoíris desde el avión':'dia','Gafas de sol dentro de la terminal':'dia'
};
MODES.playa.when={
 'Alguien rojo como una gamba':'calor','Bañador muy pequeño':'calor','Alguien enterrado en la arena':'calor','Socorrista silbando':'verano','Alguien nadando':'calor',
 'Alguien echándose crema':'calor','Alguien con aletas por la arena':'calor','Alguien que llega a las ocho de la mañana a coger sitio':'verano','Gente jugando a las palas':'dia',
 'Bandera amarilla':'verano','Bandera roja':'verano','Medusa':'verano','Ola que moja una toalla':'calor','Alguien en paddle surf':'calor dia','Moto de agua':'calor dia',
 'Alguien con gafas de buceo':'calor','Alguien que no se mete porque está fría':'calor','Flotador que se lleva el viento':'calor','Alguien en kayak':'dia','Barco pirata turístico':'verano dia',
 'Sombrilla volando':'calor','Flotador con forma de animal':'calor','Hamaca de alquiler':'verano','Crema solar':'calor','Tienda de campaña de playa':'calor','Ducha de la playa':'verano',
 'Bandera de un país en la sombrilla':'calor','Vendedor de cocos o mojitos':'verano','Helado derritiéndose':'calor','Chiringuito lleno':'calor','Polo de hielo':'calor','Sandía':'verano',
 'Avioneta con publicidad':'verano dia','Sol':'dia','Parapente':'dia','Helicóptero':'dia',
 '«El agua está buenísima» (y está helada)':'calor','«Échate crema»':'calor','«Me he quemado»':'calor','«Espera a hacer la digestión»':'calor','«Una ola más y salimos»':'calor',
 '«¿Dónde está la sombrilla?»':'calor','«¿Vamos al agua?»':'calor','«Qué calor»':'calor','«Ponte la camiseta»':'calor','«Un helado, porfa»':'calor'
};
MODES.oficina.when={'Alguien con chaqueta en agosto':'verano'};
