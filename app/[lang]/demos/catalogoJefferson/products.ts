/**
 * Catálogo demo de Jefferson — generado a partir del Excel de productos
 * (`productos_2026-12-15_2327.xlsx`). Datos estáticos: precios en RD$.
 *
 * Las imágenes son referenciales: fotos de producto de Open Food Facts
 * (CC BY-SA) y fotos genéricas por categoría de Wikimedia Commons. Las que no
 * cargan caen a un recuadro con el icono de la categoría.
 */

export type Product = {
  id: string;
  name: string;
  /** Presentación del bulto, p. ej. "12 und" o "six pack". */
  pack: string | null;
  category: string;
  /** Precio de venta del bulto, en RD$. */
  price: number;
  /** Precio por mayor a partir de cierta cantidad de bultos. */
  wholesale?: { price: number; from: number };
  /** Sabores o colores a elegir. */
  options?: string[];
  description?: string;
  image?: string;
  offer?: boolean;
};

export const PRODUCTS: Product[] = [
  {
    "id": "aceite-el-gallo-24-unidades",
    "name": "Aceite el gallo",
    "pack": "24 und",
    "category": "Aceite",
    "price": 550.0,
    "description": "Pack de 24 botellas de aceite vegetal. Cada botella contiene aceite de buena calidad, presentado en envases de plástico transparente que facilitan ver el producto. Ideal para cocina diaria: freír, saltear y preparar comidas. Este empaque múltiple es perfecto para negocios, restaurantes o para ahorrar comprando cantidad. Abastécete con todo lo que necesitas para tu cocina sin tener que recomprar frecuentemente.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Bottle_1_liter_Sunflower_refined_oil.jpg/500px-Bottle_1_liter_Sunflower_refined_oil.jpg"
  },
  {
    "id": "agua-planeta-azul-20-un",
    "name": "Agua planeta azul",
    "pack": "20 und",
    "category": "Agua",
    "price": 160.0,
    "description": "Pack de 20 botellas de agua purificada en presentación individual. Cada botella viene con tapa de seguridad de color azul y etiqueta clara. Ideal para mantener en casa, oficina o llevar contigo. Perfecto para hidratación diaria, eventos, o para tener siempre disponible. Contenido transparente que permite verificar la calidad del producto.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Water_Bottles_Image.png/500px-Water_Bottles_Image.png"
  },
  {
    "id": "agua-sana-20-unidades",
    "name": "Agua sana",
    "pack": "20 und",
    "category": "Agua",
    "price": 140.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Water_Bottles_Image.png/500px-Water_Bottles_Image.png"
  },
  {
    "id": "fundas-de-agua",
    "name": "Fundas de agua",
    "pack": null,
    "category": "Agua",
    "price": 75.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Water_Bottles_Image.png/500px-Water_Bottles_Image.png"
  },
  {
    "id": "azucar-1-libra",
    "name": "Azucar 1 libra",
    "pack": null,
    "category": "Azucar",
    "price": 40.0,
    "description": "Azúcar de caña pura en presentación de 1 libra. Producto ideal para endulzar bebidas, preparar postres, repostería y conservas. Su empaque conserva la frescura y permite un almacenamiento fácil en la cocina. Perfecto para uso diario en el hogar, en cafeterías o negocios de alimentos. Aporta el dulzor necesario para tus recetas favoritas con una calidad confiable.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/31/Sugar_on_a_blue_plate_%28close_up%29.jpg/500px-Sugar_on_a_blue_plate_%28close_up%29.jpg"
  },
  {
    "id": "bizcocho-dolly-de-pina-15-unidades",
    "name": "Bizcocho Dolly de piña",
    "pack": "15 und",
    "category": "Bizcocho",
    "price": 195.0,
    "description": "Pack de 15 bizcochitos Dolly con relleno de piña y néctar. Cada unidad tiene un sabor tropical y textura esponjosa, ideal para acompañar café, té o como merienda rápida. Los bizcochitos vienen en presentación individual en empaque sellado que mantiene su frescura. Perfectos para llevar al trabajo, escuela o compartir en casa. Disfrútalos en cualquier momento del día como postre ligero o snack.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cheshire_cupcakes.jpg/500px-Cheshire_cupcakes.jpg"
  },
  {
    "id": "bizcocho-dolly-maiz-12-unidades",
    "name": "Bizcocho Dolly maíz",
    "pack": "12 und",
    "category": "Bizcocho",
    "price": 160.0,
    "description": "Pack de 12 bizcochospaquete de maíz con la clásica receta Dolly. Cada unidad viene en empaque individual, ideal para llevar en la lonchera, el trabajo o compartir. Estos bizcochitos tienen ese sabor tradicional a maíz que caracteriza este producto, con una textura esponjosa y dorada. Perfecto para acompañar café, té o como merienda rápida en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cheshire_cupcakes.jpg/500px-Cheshire_cupcakes.jpg"
  },
  {
    "id": "dolly-delicia-16-unidades",
    "name": "Dolly delicia",
    "pack": "16 und",
    "category": "Bizcocho",
    "price": 195.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cheshire_cupcakes.jpg/500px-Cheshire_cupcakes.jpg"
  },
  {
    "id": "sponggy-16-und",
    "name": "Sponggy",
    "pack": "16 und",
    "category": "Bizcocho",
    "price": 210.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cheshire_cupcakes.jpg/500px-Cheshire_cupcakes.jpg"
  },
  {
    "id": "volcanes-dolly-s-de-guayaba-caja-12-und",
    "name": "Volcanes Dolly's de guayaba",
    "pack": "caja 12 und",
    "category": "Bizcocho",
    "price": 195.0,
    "description": "Caja con 12 volcanes de guayaba rellenos de mermelada. Estos bizcochos tienen forma redondeada característica con un centro jugoso de guayaba. Perfectos para acompañar café, té o como postre rápido. Ideal para compartir en familia, llevar a la oficina o tener en casa para momentos de antojo. Cada unidad viene en empaque individual que facilita su transporte y consumo.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Cheshire_cupcakes.jpg/500px-Cheshire_cupcakes.jpg"
  },
  {
    "id": "bolon-boligoma-12-unidades",
    "name": "Bolon boligoma",
    "pack": "12 und",
    "category": "Bolones",
    "price": 80.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Dum_Dums_Lollipops.jpg/500px-Dum_Dums_Lollipops.jpg"
  },
  {
    "id": "bolon-pin-pop-48-unidades",
    "name": "Bolon pin pop",
    "pack": "48 und",
    "category": "Bolones",
    "price": 195.0,
    "image": "https://images.openfoodfacts.org/images/products/770/217/407/6562/front_es.3.400.jpg"
  },
  {
    "id": "bolones-big-bon",
    "name": "Bolones Big bon",
    "pack": null,
    "category": "Bolones",
    "price": 195.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Dum_Dums_Lollipops.jpg/500px-Dum_Dums_Lollipops.jpg"
  },
  {
    "id": "cafe-pilo-media-libra",
    "name": "Café pilo media libra",
    "pack": null,
    "category": "Café",
    "price": 180.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Coarsely_grounded_coffee_beans_in_white_bowl_with_intact_roasted_bean.png/500px-Coarsely_grounded_coffee_beans_in_white_bowl_with_intact_roasted_bean.png"
  },
  {
    "id": "cafe-santo-domingo-media-libra",
    "name": "Café santo domingo media libra",
    "pack": null,
    "category": "Café",
    "price": 225.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Coarsely_grounded_coffee_beans_in_white_bowl_with_intact_roasted_bean.png/500px-Coarsely_grounded_coffee_beans_in_white_bowl_with_intact_roasted_bean.png"
  },
  {
    "id": "cafe-santo-domingo-sobre-12-unidades",
    "name": "Café santo domingo sobre",
    "pack": "12 und",
    "category": "Café",
    "price": 400.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Coarsely_grounded_coffee_beans_in_white_bowl_with_intact_roasted_bean.png/500px-Coarsely_grounded_coffee_beans_in_white_bowl_with_intact_roasted_bean.png"
  },
  {
    "id": "bubbaloo-banana-70-und",
    "name": "Bubbaloo banana",
    "pack": "70 und",
    "category": "Chicle",
    "price": 275.0,
    "image": "https://images.openfoodfacts.org/images/products/75073244/front_en.3.400.jpg"
  },
  {
    "id": "bubbaloo-fresa-70-und",
    "name": "Bubbaloo fresa",
    "pack": "70 und",
    "category": "Chicle",
    "price": 275.0,
    "image": "https://images.openfoodfacts.org/images/products/75073244/front_en.3.400.jpg"
  },
  {
    "id": "chicle-aci-pogo-100-unidades",
    "name": "Chicle aci pogo",
    "pack": "100 und",
    "category": "Chicle",
    "price": 120.0,
    "description": "Chicle ácido Pogo en presentación de 100 unidades. Cada goma tiene sabor frutal intenso y acidez que proporciona una experiencia de masticado prolongado. Los caramelos vienen en envolturas de colores verde y naranja brillantes. Contenido neto: 290 g. Ideal para repartir entre amigos, llevar a eventos o tener en casa para disfrutar en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Kaugummis.jpg/500px-Kaugummis.jpg"
  },
  {
    "id": "chicle-bubbaloo",
    "name": "Chicle bubbaloo",
    "pack": null,
    "category": "Chicle",
    "price": 275.0,
    "description": "Chicle de sabor plátano y banana en presentación de 7 piezas. Cada chicle tiene una textura suave y un sabor frutal intenso que dura varios minutos. La envoltura amarilla con el logo de Bubbaloo lo hace fácil de identificar. Perfecto para llevar en la bolsa, compartir con amigos o disfrutar cuando quieras refrescar tu aliento con un toque de fruta tropical.",
    "image": "https://images.openfoodfacts.org/images/products/75073244/front_en.3.400.jpg"
  },
  {
    "id": "chicle-chibolon-100-unidades",
    "name": "Chicle chibolon",
    "pack": "100 und",
    "category": "Chicle",
    "price": 100.0,
    "description": "Paquete de 100 chicles de goma tipo bola con sabor a frutas surtidas. Cada chicle viene envuelto individualmente y ofrece colores vibrantes: rojo, amarillo, verde y azul. Ideal para vender por unidad o como sorpresa en fiestas infantiles. Textura elástica y masticable que se mantiene durante varios minutos. Perfecto para tiendas, kioscos o eventos donde buscas atraer a niños y jóvenes con un clásico de las golosinas.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Kaugummis.jpg/500px-Kaugummis.jpg"
  },
  {
    "id": "chicle-clorets-azul-60-unidades",
    "name": "Chicle clorets azul",
    "pack": "60 und",
    "category": "Chicle",
    "price": 200.0,
    "description": "Caja con 60 chicles de menta fresca. Cada chicle viene en su envoltorio individual, ideal para llevar en tu bolso o compartir. El sabor es intenso y duradero, perfecto para refrescar tu aliento después de comer o durante el día. Contiene clorofila que ayuda a mantener una boca fresca. Úsalos cuando necesites un refrescante rápido y conveniente.",
    "image": "https://images.openfoodfacts.org/images/products/762/220/143/0498/front_en.3.400.jpg"
  },
  {
    "id": "chicle-clorets-verde-100-unidades",
    "name": "Chicle clorets verde",
    "pack": "100 und",
    "category": "Chicle",
    "price": 310.0,
    "description": "Chicle de menta en presentación de 280 g con aproximadamente 100 unidades. Cada chicle ofrece 60 minutos de buen aliento gracias a su fórmula con clorofila. Sabor refrescante a menta que se mantiene durante el masticado. Envase verde con cierre práctico. Ideal para llevar en tu bolsa, usar después de las comidas o mantener tu aliento fresco durante el día. Perfecto para compartir o tener siempre a mano.",
    "image": "https://images.openfoodfacts.org/images/products/762/220/143/0498/front_en.3.400.jpg"
  },
  {
    "id": "chicle-ojo-loco-100-unidades",
    "name": "Chicle ojo loco",
    "pack": "100 und",
    "category": "Chicle",
    "price": 100.0,
    "description": "Paquete de 100 chicles con forma de ojo diseñados para sorprender. Cada chicle tiene un iris azul brillante sobre fondo blanco y detalles en rojo, creando un efecto visual divertido y único. El empaque rojo muestra la característica cara sonriente de ojos saltones que define el producto. Ideal para fiestas infantiles, bolsas de dulces, detalles en eventos o simplemente para disfrutar de su original presentación. Perfectos para regalar o decorar espacios temáticos.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Kaugummis.jpg/500px-Kaugummis.jpg"
  },
  {
    "id": "chicle-ola-bola-48-unidades",
    "name": "Chicle ola bola",
    "pack": "48 und",
    "category": "Chicle",
    "price": 210.0,
    "description": "Paquete de 48 chicles de bola de colores brillantes: rojo, amarillo, azul, verde, rosa y naranja. Cada chicle viene envuelto individualmente con papel estampado. Ideal para niños y para distribuir en fiestas, cumpleaños o eventos escolares. Sabor clásico duradero que mantiene el chicle suave por más tiempo. Perfecto para regalos en bolsas de sorpresas o para tener siempre a mano.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Kaugummis.jpg/500px-Kaugummis.jpg"
  },
  {
    "id": "chicle-trident-4s-40-unidades",
    "name": "Chicle Trident 4s",
    "pack": "40 und",
    "category": "Chicle",
    "price": 250.0,
    "description": "Chicle de menta en presentación de 40 paquetes individuales. Cada paquete contiene 4 gomas de mascar con sabor fresco y duradero. Ideal para mantener tu aliento fresco durante el día o después de las comidas. Viene en envase rojo compacto, perfecto para llevar a cualquier lugar o para abastecer tu tienda, oficina o hogar con suficientes unidades.",
    "image": "https://images.openfoodfacts.org/images/products/001/254/600/7481/front_en.3.400.jpg"
  },
  {
    "id": "chicle-trident-5s-18-unidades",
    "name": "Chicle trident 5s",
    "pack": "18 und",
    "category": "Chicle",
    "price": 435.0,
    "description": "Pack de 18 chicles individuales con sabor fresa y frutilla. Cada chicle contiene microcápsulas que liberan sabor fresco y duradero. Presentación en envases rojos individuales de 8.5 g cada uno. Ideal para llevar en tu bolso, mochila o escritorio. Disfruta de un chicle refrescante en cualquier momento del día.",
    "image": "https://images.openfoodfacts.org/images/products/001/254/600/7481/front_en.3.400.jpg"
  },
  {
    "id": "chicle-trident-splash-10-unidades",
    "name": "Chicle trident splash",
    "pack": "10 und",
    "category": "Chicle",
    "price": 415.0,
    "description": "Pack de 10 chicles con sabor artificial a yerbabuena. Cada blíster contiene 9 piezas de goma de mascar en presentación individual. Envoltorio verde y negro con diseño moderno. Fórmula Splash que libera sabor intenso al masticar. Ideal para refrescar el aliento después de las comidas, durante el trabajo o en cualquier momento del día. Producto de larga duración.",
    "image": "https://images.openfoodfacts.org/images/products/001/254/600/7481/front_en.3.400.jpg"
  },
  {
    "id": "chicle-yida-30-unidades",
    "name": "Chicle Yida",
    "pack": "30 und",
    "category": "Chicle",
    "price": 225.0,
    "description": "Pack de 30 chicles de fresa con sabor a frutas naturales. Presentación en envase rosa con fresas frescas en la imagen. Cada chicle viene en blister individual para mantener su frescura. Sabor intenso y duradero que se mantiene durante varios minutos de masticación. Ideal para refrescar tu aliento después de comer, llevarlo contigo en la bolsa o compartir con amigos. Perfecto para cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Kaugummis.jpg/500px-Kaugummis.jpg"
  },
  {
    "id": "chicle-zizi-20-unidades",
    "name": "Chicle zizi",
    "pack": "20 und",
    "category": "Chicle",
    "price": 160.0,
    "description": "Pack de 20 chicles Zizi en variados sabores y colores: verde, naranja, rosa y amarillo. Cada caja individual contiene chicle con sabor frutal intenso. Los envases vienen en presentación colorida con personajes alegres impresos. Ideal para llevar en la mochila, bolso o compartir. Perfecto para momentos de diversión o como detalle para regalar a niños.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Kaugummis.jpg/500px-Kaugummis.jpg"
  },
  {
    "id": "bombones-choc-bon-bolsa-50-und",
    "name": "Bombones Choc Bon",
    "pack": "bolsa 50 und",
    "category": "Chocolates",
    "price": 195.0,
    "description": "Bolsa de 50 bombones Choc Bon con cobertura de chocolate y relleno de grasa vegetal. Cada unidad viene envuelta en papel dorado, lista para vender o regalar. Sabor dulce que atrae tanto a niños como a adultos. Presentación ideal para negocios de golosinas, kioscos o tiendas. Perfecto para ofrecer como dulce después de las comidas o como detalle en eventos.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "bon-bon-taw-taw-65-un",
    "name": "Bon Bon Taw Taw",
    "pack": "65 und",
    "category": "Chocolates",
    "price": 290.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "choco-vitos-12-unidades",
    "name": "Choco vitos",
    "pack": "12 und",
    "category": "Chocolates",
    "price": 50.0,
    "description": "Pack de 12 chocolates de chocolate con maní recubierto. Cada unidad viene en empaque individual de aluminio azul brillante con diseño colorido que muestra personajes animados. Los chocolates tienen forma redondeada y están hechos con chocolate oscuro. Perfecto para compartir, regalar o disfrutar como merienda. Ideal para llevar a la escuela, el trabajo o para tener en casa en momentos de antojo.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-bianchi-12-unidades",
    "name": "Chocolate bianchi",
    "pack": "12 und",
    "category": "Chocolates",
    "price": 190.0,
    "description": "Pack de 12 barras de chocolate crocante con caramelo y maní de 25 g cada una. Total 300 g. Cada barra combina chocolate blanco con trozos crujientes y caramelo, cubiertos de maní. Ideal para compartir, regalar o disfrutar como snack durante el día. Perfecto para los amantes del chocolate con texturas variadas.",
    "image": "https://images.openfoodfacts.org/images/products/072/486/900/2271/front_en.3.400.jpg"
  },
  {
    "id": "chocolate-botoneta-24-unidades",
    "name": "Chocolate botoneta",
    "pack": "24 und",
    "category": "Chocolates",
    "price": 100.0,
    "description": "Paquete de 24 botonetas de chocolate con sabores variados. Cada unidad contiene bolitas de chocolate de colores (rojo, verde, naranja, azul) recubierto con chocolate. Presentación en bolsas individuales con diseño en negro y amarillo. Ideal para repartir en fiestas, eventos escolares, detalles pequeños o para disfrutar en familia. Perfecto como golosina de bolsillo o para armar sorpresas.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-conito-best-pote-70-und",
    "name": "Chocolate conito Best",
    "pack": "pote 70 und",
    "category": "Chocolates",
    "price": 275.0,
    "description": "Pote con 70 galletas Best sabor chocolate con leche. Cada galleta viene envuelta en papel dorado brillante, lista para comer. Perfectas para compartir en familia, llevar como snack al trabajo o la escuela, o tener siempre a mano en casa. Su tamaño compacto las hace fáciles de guardar y transportar. Ideal para momentos dulces durante el día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-conito-colores-best-80-und",
    "name": "Chocolate conito colores Best",
    "pack": "80 und",
    "category": "Chocolates",
    "price": 275.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-ducrem-36-unidade",
    "name": "Chocolate Ducrem",
    "pack": "36 und",
    "category": "Chocolates",
    "price": 155.0,
    "description": "Caja de chocolates con relleno de crema y fresas. Contiene 36 unidades individuales envueltas, ideales para compartir o guardar. Presenta un empaque rosa vibrante con diseño atractivo que destaca el sabor a fresa. Cada pieza combina chocolate con un interior cremoso y notas frutales. Perfecto para regalar, disfrutar en familia o tener siempre a mano como dulce de bolsillo.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-faster-coco-24-un",
    "name": "Chocolate Faster Coco",
    "pack": "24 und",
    "category": "Chocolates",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-fastes-fresa-24-un",
    "name": "Chocolate Fastes Fresa",
    "pack": "24 und",
    "category": "Chocolates",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-ladybird-100-unidades",
    "name": "Chocolate ladybird",
    "pack": "100 und",
    "category": "Chocolates",
    "price": 390.0,
    "description": "Caja con 100 chocolates en forma de mariquita roja con detalles negros. Cada pieza tiene un tamaño pequeño y compacto, ideal para compartir o regalar en eventos. El envase transparente con tapa permite ver el producto. Con sabor a chocolate y crema, son perfectos para fiestas, cumpleaños, detalles corporativos o como golosina para disfrutar en familia. Presentación atractiva que combina diversión y sabor.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-lavera-24-un",
    "name": "Chocolate Lavera",
    "pack": "24 und",
    "category": "Chocolates",
    "price": 195.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-mas-mas-bolsa-24-und",
    "name": "Chocolate Más Más",
    "pack": "bolsa 24 und",
    "category": "Chocolates",
    "price": 375.0,
    "description": "Bolsa de 24 chocolates Más Más en presentación individual. Cada pieza trae chocolate con relleno de caramelo y maní, envuelta en papel morado distintivo. Formato ideal para compartir, llevar al trabajo o tener en casa. Perfecto para momentos de antojo, fiestas o como detalle para regalar.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-multi-stars",
    "name": "Chocolate Multi Stars",
    "pack": null,
    "category": "Chocolates",
    "price": 180.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-rocco-caja-24-und",
    "name": "Chocolate Rocco",
    "pack": "caja 24 und",
    "category": "Chocolates",
    "price": 180.0,
    "description": "Caja con 24 barras de chocolate Rocco. Cada barra combina chocolate oscuro con un toque de sabor a mar, en un envase amarillo y azul con diseño de hojas. Perfecto para disfrutar como postre individual, compartir con familia o llevar en la mochila. Ideal para momentos dulces durante el día o como detalle para regalar.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "chocolate-rocky-bolsa-24-und",
    "name": "Chocolate Rocky",
    "pack": "bolsa 24 und",
    "category": "Chocolates",
    "price": 375.0,
    "description": "Bolsa con 24 unidades de chocolate rocky. Cada pieza tiene un centro de caramelo y maní recubierto de chocolate. Viene en empaque amarillo con diseño clásico. Perfecto para compartir, regalar o disfrutar en momentos dulces. Ideal para fiestas, oficinas o cuando necesitas un dulce crujiente y satisfactorio.",
    "image": "https://images.openfoodfacts.org/images/products/501/003/500/0581/front_en.3.400.jpg"
  },
  {
    "id": "chocolate-snack-24-unidades",
    "name": "Chocolate snack",
    "pack": "24 und",
    "category": "Chocolates",
    "price": 195.0,
    "description": "Caja de 24 snacks de chocolate con relleno de caramelo. Cada unidad viene en empaque individual, ideal para llevar en la mochila, bolso o compartir. El chocolate cubierto de caramelo ofrece una combinación de sabores dulces en cada bocado. Perfecto para momentos de antojo durante el día, meriendas escolares o como detalle en fiestas y celebraciones.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "jolly-rolls-chocolate-30-und",
    "name": "Jolly Rolls Chocolate",
    "pack": "30 und",
    "category": "Chocolates",
    "price": 130.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "jolly-rolls-fresa-30-und",
    "name": "Jolly Rolls Fresa",
    "pack": "30 und",
    "category": "Chocolates",
    "price": 130.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "monedas-de-chocolate-super-coins-pote-150-und",
    "name": "Monedas De Chocolate Super Coins",
    "pack": "pote 150 und",
    "category": "Chocolates",
    "price": 375.0,
    "description": "Galletas de chocolate en forma de monedas doradas, presentadas en pote con 150 unidades. Cada galleta tiene un acabado brillante y relieve que imita una moneda, perfectas para compartir. El chocolate cubre la galleta crujiente en el interior. Ideales para disfrutar como snack, agregar a loncheras, fiestas infantiles o regalar en ocasiones especiales.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Chocolate_candies_with_swirl.jpg/500px-Chocolate_candies_with_swirl.jpg"
  },
  {
    "id": "nucita-crema-con-avellanas-caja-18-und",
    "name": "Nucita crema con avellanas",
    "pack": "caja 18 und",
    "category": "Chocolates",
    "price": 135.0,
    "description": "Caja con 18 unidades de crema de chocolate con avellanas. Cada porción contiene chocolate suave y avellanado en presentación individual de 180 g total. Producto sin colorantes artificiales. Ideal para llevar en tu mochila, compartir en la oficina o disfrutar en cualquier momento del día como snack dulce y práctico.",
    "image": "https://images.openfoodfacts.org/images/products/770/201/102/1915/front_en.8.400.jpg"
  },
  {
    "id": "compota-rica",
    "name": "Compota rica",
    "pack": null,
    "category": "Compota",
    "price": 33.3,
    "description": "Compota Rica en dos sabores: melocotón y manzana. Presentación en pouch de 150 g con tapa roja. Contiene vitaminas y minerales, sin colorantes artificiales. Textura suave y natural, ideal para bebés y niños a partir de 6 meses. Perfecta como snack saludable o complemento en desayunos y meriendas. Fácil de transportar y consumir.",
    "image": "https://images.openfoodfacts.org/images/products/073/505/101/7089/front_en.12.400.jpg"
  },
  {
    "id": "cereal-12-unidades",
    "name": "Cereal",
    "pack": "12 und",
    "category": "Confle",
    "price": 200.0,
    "description": "Pack de 12 cajas de cereal con sabor a chocolate. Cada caja trae bolitas crujientes de cereal recubierto con chocolate, ideal para el desayuno o como snack. El empaque muestra un personaje cartoon sonriente en azul y amarillo. Perfectas para llevar al colegio, la oficina o disfrutar en casa. Mantén tu despensa surtida con esta presentación económica.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Photo_cornflakes.jpg/500px-Photo_cornflakes.jpg"
  },
  {
    "id": "confle-rey-5-lb",
    "name": "Confle rey",
    "pack": "5 lb",
    "category": "Confle",
    "price": 410.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Photo_cornflakes.jpg/500px-Photo_cornflakes.jpg"
  },
  {
    "id": "confle-rey-chocolate-4-lb",
    "name": "Confle rey chocolate",
    "pack": "4 lb",
    "category": "Confle",
    "price": 410.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Photo_cornflakes.jpg/500px-Photo_cornflakes.jpg"
  },
  {
    "id": "cucharas-plasticas",
    "name": "Cucharas plásticas",
    "pack": null,
    "category": "Desechables",
    "price": 25.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Fourchette_en_bois_-_dessous.jpg/500px-Fourchette_en_bois_-_dessous.jpg"
  },
  {
    "id": "envases-4-ideal-para-helados-y-habichuela",
    "name": "Envases #4 ideal para helados y habichuela",
    "pack": null,
    "category": "Desechables",
    "price": 185.0
  },
  {
    "id": "funda-12",
    "name": "Funda # 12",
    "pack": null,
    "category": "Desechables",
    "price": 45.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jayla3.jpg/500px-Jayla3.jpg"
  },
  {
    "id": "funda-2-trasparente",
    "name": "Funda # 2 trasparente",
    "pack": null,
    "category": "Desechables",
    "price": 20.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jayla3.jpg/500px-Jayla3.jpg"
  },
  {
    "id": "funda-4",
    "name": "Funda # 4",
    "pack": null,
    "category": "Desechables",
    "price": 25.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jayla3.jpg/500px-Jayla3.jpg"
  },
  {
    "id": "funda-2",
    "name": "Funda #2",
    "pack": null,
    "category": "Desechables",
    "price": 20.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jayla3.jpg/500px-Jayla3.jpg"
  },
  {
    "id": "funda-26",
    "name": "Funda #26",
    "pack": null,
    "category": "Desechables",
    "price": 85.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jayla3.jpg/500px-Jayla3.jpg"
  },
  {
    "id": "funda-51",
    "name": "Funda #51",
    "pack": null,
    "category": "Desechables",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jayla3.jpg/500px-Jayla3.jpg"
  },
  {
    "id": "funda-de-papel-2",
    "name": "Funda de papel # 2",
    "pack": null,
    "category": "Desechables",
    "price": 35.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Brown_Bag_%28with_staple%29.jpg/500px-Brown_Bag_%28with_staple%29.jpg"
  },
  {
    "id": "funda-de-papel-4",
    "name": "Funda de papel # 4",
    "pack": null,
    "category": "Desechables",
    "price": 45.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Brown_Bag_%28with_staple%29.jpg/500px-Brown_Bag_%28with_staple%29.jpg"
  },
  {
    "id": "funda-de-tanque",
    "name": "Funda de tanque",
    "pack": null,
    "category": "Desechables",
    "price": 40.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Jayla3.jpg/500px-Jayla3.jpg"
  },
  {
    "id": "plato-con-y-sin-divisiones",
    "name": "Plato con y sin divisiones",
    "pack": null,
    "category": "Desechables",
    "price": 7.0,
    "wholesale": {
      "price": 5.87,
      "from": 100
    },
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Paper_Plate.jpg/500px-Paper_Plate.jpg"
  },
  {
    "id": "servilletas-400-unidades",
    "name": "Servilletas",
    "pack": "400 und",
    "category": "Desechables",
    "price": 75.0
  },
  {
    "id": "tenedores-plasticos",
    "name": "Tenedores plásticos",
    "pack": null,
    "category": "Desechables",
    "price": 25.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d7/Fourchette_en_bois_-_dessous.jpg/500px-Fourchette_en_bois_-_dessous.jpg"
  },
  {
    "id": "vaso-5",
    "name": "Vaso # 5",
    "pack": null,
    "category": "Desechables",
    "price": 65.0
  },
  {
    "id": "vaso-7",
    "name": "Vaso # 7",
    "pack": null,
    "category": "Desechables",
    "price": 65.0
  },
  {
    "id": "vasos-foam-12",
    "name": "Vasos foam #12",
    "pack": null,
    "category": "Desechables",
    "price": 70.0
  },
  {
    "id": "vasos-foam-16",
    "name": "Vasos foam #16",
    "pack": null,
    "category": "Desechables",
    "price": 120.0
  },
  {
    "id": "cloro-bonaplus-20-un",
    "name": "Cloro bonaplus",
    "pack": "20 und",
    "category": "Detergente y limpieza",
    "price": 100.0,
    "wholesale": {
      "price": 90.0,
      "from": 4
    }
  },
  {
    "id": "shampoo-bonaplus-20-un",
    "name": "Shampoo bonaplus",
    "pack": "20 und",
    "category": "Detergente y limpieza",
    "price": 100.0
  },
  {
    "id": "suavizante-brillante-12-unidades",
    "name": "Suavizante brillante",
    "pack": "12 und",
    "category": "Detergente y limpieza",
    "price": 240.0
  },
  {
    "id": "suavizante-downy-12-un",
    "name": "Suavizante downy",
    "pack": "12 und",
    "category": "Detergente y limpieza",
    "price": 220.0
  },
  {
    "id": "suavizante-macier-12-un",
    "name": "Suavizante macier",
    "pack": "12 und",
    "category": "Detergente y limpieza",
    "price": 120.0
  },
  {
    "id": "vainilla-bonaplus-20-un",
    "name": "Vainilla bonaplus",
    "pack": "20 und",
    "category": "Detergente y limpieza",
    "price": 100.0,
    "wholesale": {
      "price": 90.0,
      "from": 4
    }
  },
  {
    "id": "vinagre-bonaplus-20-un",
    "name": "Vinagre bonaplus",
    "pack": "20 und",
    "category": "Detergente y limpieza",
    "price": 100.0,
    "wholesale": {
      "price": 90.0,
      "from": 4
    }
  },
  {
    "id": "caramelos-arcor-mini-bolsa-100-und",
    "name": "Caramelos Arcor mini",
    "pack": "bolsa 100 und",
    "category": "Dulces",
    "price": 190.0,
    "description": "Bolsa con 100 caramelos mini de miel. Presentación individual envueltos en papel, ideales para distribuir, regalar o disfrutar en porciones pequeñas. El empaque amarillo y rojo mantiene los caramelos protegidos y frescos. Perfecto para tener a mano en casa, la oficina o para llevar en el bolso. Cada unidad ofrece un sabor dulce y suave.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "caramelos-cappuccino-100-und",
    "name": "Caramelos Cappuccino",
    "pack": "100 und",
    "category": "Dulces",
    "price": 390.0,
    "description": "Caramelos de chocolate y leche con sabor a cappuccino. Presentación de 1000 g con aproximadamente 100 unidades individuales envueltas. Cada caramelo combina un centro de chocolate blanco cremoso con sabor cappuccino intenso. Perfectos para disfrutar después de las comidas, como regalo o para mantener en casa. Su tamaño compacto los hace prácticos para llevar en el bolso o compartir.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "caramelos-panca-cherry-soda-bolsa-100-und",
    "name": "Caramelos Panca Cherry Soda",
    "pack": "bolsa 100 und",
    "category": "Dulces",
    "price": 100.0,
    "description": "Caramelos de cereza efervescentes en bolsa de 100 unidades. Cada caramelo tiene un sabor dulce a cereza con un toque de burbujas que crean una experiencia refrescante en la boca. Los caramelos vienen en envolturas individuales de colores rosa y rojo, perfectos para mantener el producto fresco. Con un peso total de 450 gramos, esta presentación es ideal para compartir en fiestas, reuniones familiares o para disfrutar gradualmente. El sabor a cereza es delicioso y adictivo, haciendo que cada caramelo sea una pequeña sorpresa.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "caramelos-surtidos-pote-100-und",
    "name": "Caramelos surtidos",
    "pack": "pote 100 und",
    "category": "Dulces",
    "price": 390.0,
    "description": "Pote con 100 caramelos surtidos en papeles de colores brillantes: dorados, rojos, azules y verdes. Cada caramelo envuelto individualmente en papel metalizado, ideal para tener en casa, oficina o para distribuir en eventos. Variedad de sabores en cada presentación. Perfecto como golosina para compartir, decorar piñatas o regalar en ocasiones especiales.",
    "image": "https://images.openfoodfacts.org/images/products/842/661/700/5788/front_en.6.400.jpg"
  },
  {
    "id": "chicles-mini-bum-bolsa-100-und",
    "name": "Chicles Mini Bum",
    "pack": "bolsa 100 und",
    "category": "Dulces",
    "price": 125.0,
    "description": "Bolsa de 100 chicles Mini Bum con sabor a sandía. Cada pieza tiene un relleno suave y frutal que ofrece un sabor dulce y refrescante. El empaque rosa y verde facilita el almacenamiento y distribución. Ideales para compartir en fiestas, eventos o para vender en pequeñas porciones. Perfectos como detalle o regalo económico para niños y adultos que disfrutan de golosinas con sabor frutal.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "crazy-jelly-30-und",
    "name": "Crazy jelly",
    "pack": "30 und",
    "category": "Dulces",
    "price": 200.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "feroz-acidos-20-und",
    "name": "Feroz ácidos",
    "pack": "20 und",
    "category": "Dulces",
    "price": 170.0,
    "description": "Pack de 20 unidades de caramelos ácidos Feroz. Dulces de sabor intenso y acidez pronunciada, ideales para quien disfruta de las golosinas con un toque picante en la boca. Cada unidad viene en empaque individual. Perfecto para compartir, llevar en la mochila o tener en casa para momentos de antojo. Disfruta de la combinación de sabores ácidos en cada caramelo.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "frutza-xl-30-unidades",
    "name": "Frutza XL",
    "pack": "30 und",
    "category": "Dulces",
    "price": 150.0,
    "description": "Caja de caramelos Frutzã XL con surtido de sabores frutales. Incluye varias presentaciones de dulces de tamaño XL en empaque rojo festivo con diseño de frutas. Los caramelos tienen sabores intensos a frutas naturales, ideales para disfrutar durante el día o compartir. Perfecto como regalo o para tener siempre a mano en casa, oficina o para vender en tienda.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "gomitas-trululu-fresitas",
    "name": "Gomitas Trululu fresitas",
    "pack": null,
    "category": "Dulces",
    "price": 40.0,
    "description": "Gomitas de fruta con sabor a fresa en presentación de bolsa rosa vibrante. Cada pieza tiene forma redondeada y color rojo intenso, ideal para un snack dulce y masticable. Contienen azúcares y están diseñadas para disfrutar en cualquier momento del día. Perfectas para compartir, llevar a la escuela o simplemente para satisfacer ese antojo de dulce.",
    "image": "https://images.openfoodfacts.org/images/products/770/299/304/1284/front_es.7.400.jpg"
  },
  {
    "id": "mix-colombina-dulces-variados",
    "name": "Mix Colombina",
    "pack": "dulces variados",
    "category": "Dulces",
    "price": 245.0,
    "image": "https://images.openfoodfacts.org/images/products/770/201/100/1481/front_en.3.400.jpg"
  },
  {
    "id": "nieve-de-fruta-12-unidades",
    "name": "Nieve de fruta",
    "pack": "12 und",
    "category": "Dulces",
    "price": 110.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "oka-loca-nano-12-unidades",
    "name": "Oka loca nano",
    "pack": "12 und",
    "category": "Dulces",
    "price": 220.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "tirintin-besos-paquete-24-und",
    "name": "Tirintin besos",
    "pack": "paquete 24 und",
    "category": "Dulces",
    "price": 80.0,
    "description": "Paquete de 24 unidades de Tirintin Besos, dulces de caramelo relleno con sabor a fresa. Cada pieza tiene forma de corazón envuelto en papel individual, con envoltura rosa y presentación festiva. El caramelo combina una capa exterior crocante con un centro suave y cremoso. Ideal para compartir, regalar en ocasiones especiales o tener a mano como dulce de bolsillo. Perfecto para fiestas infantiles, detalles a granel o simplemente para disfrutar en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "tirintin-corazon-paquete-24-und",
    "name": "Tirintin corazón",
    "pack": "paquete 24 und",
    "category": "Dulces",
    "price": 80.0,
    "description": "Paquete de 24 caramelos Tirintín corazón en presentación individual. Dulces de forma de corazón rojo brillante con sabor frutado. Cada unidad viene envuelta, ideal para compartir o disfrutar uno a uno. La bolsa roja con etiqueta negra de \"Exceso en azúcares\" es práctica para llevar. Perfecto para fiestas, regalos o como golosina de cada día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "salami-estelar",
    "name": "Salami Estelar",
    "pack": null,
    "category": "Embutido",
    "price": 410.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Salami_pepperoni_ZIMBO.jpg/500px-Salami_pepperoni_ZIMBO.jpg"
  },
  {
    "id": "fosforo-10-unidades",
    "name": "Fósforo",
    "pack": "10 und",
    "category": "Fosforo",
    "price": 50.0
  },
  {
    "id": "galleta-club-max-mini-9-und",
    "name": "Galleta club Max mini",
    "pack": "9 und",
    "category": "Galleta",
    "price": 40.0,
    "description": "Galletas Max mini en presentación de 9 unidades. Estas galletas cuadradas de color amarillo tienen textura crujiente con pequeños agujeros característicos. Vienen en un empaque blanco con diseño azul y rojo que las protege y facilita el transporte. Cada galleta es pequeña y práctica para llevar como snack. Ideales para acompañar café o té, como merienda rápida en el trabajo, o para compartir en cualquier momento del día.",
    "image": "https://images.openfoodfacts.org/images/products/746/758/160/3526/front_fr.5.400.jpg"
  },
  {
    "id": "galleta-club-social-12-unidades",
    "name": "Galleta club social",
    "pack": "12 und",
    "category": "Galleta",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/762/220/171/7629/front_es.8.400.jpg"
  },
  {
    "id": "galleta-hatuey-20-un",
    "name": "Galleta Hatuey",
    "pack": "20 und",
    "category": "Galleta",
    "price": 160.0,
    "image": "https://images.openfoodfacts.org/images/products/005/122/863/7684/front_es.4.400.jpg"
  },
  {
    "id": "galleta-jungla-12-unidades",
    "name": "Galleta jungla",
    "pack": "12 und",
    "category": "Galleta",
    "price": 85.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galleta-manicotti-12-unidades",
    "name": "Galleta manicotti",
    "pack": "12 und",
    "category": "Galleta",
    "price": 50.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galleta-ritz-normal",
    "name": "Galleta Ritz normal",
    "pack": null,
    "category": "Galleta",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/762/220/235/3321/front_es.3.400.jpg"
  },
  {
    "id": "galletas-best-12-und",
    "name": "Galletas Best",
    "pack": "12 und",
    "category": "Galleta",
    "price": 90.0,
    "description": "Paquete de 12 galletas wafer con cobertura de chocolate. Cada unidad presenta un wafer crujiente relleno y cubierto con chocolate, listo para disfrutar en cualquier momento del día. Las galletas vienen en un empaque amarillo con logo rojo que las protege durante el transporte. Perfectas para acompañar el café, té o como tentempié en el trabajo, la escuela o cualquier actividad. Ideal para llevar siempre contigo gracias a su formato individual.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galletas-club-max-original-9-und",
    "name": "Galletas Club Max original",
    "pack": "9 und",
    "category": "Galleta",
    "price": 55.0,
    "description": "Paquete de 9 galletas Club Max original. Galletas crujientes de trigo con sabor clásico, ideales para acompañar café, té o como snack durante el día. Presentación en empaque sellado que mantiene la frescura del producto. Perfectas para llevar en la lonchera, el escritorio o disfrutar en cualquier momento del día.",
    "image": "https://images.openfoodfacts.org/images/products/746/758/160/3526/front_fr.5.400.jpg"
  },
  {
    "id": "galletas-club-social-original-9-und",
    "name": "Galletas Club Social original",
    "pack": "9 und",
    "category": "Galleta",
    "price": 85.0,
    "description": "Pack de 9 paquetes de galletas Club Social Original. Galletas cuadradas y crujientes con textura característica, ideales para acompañar con queso, mermelada o comer solas. Presentación en envase azul con logo de la marca. Perfecto para la merienda, desayuno o para compartir en la oficina y casa.",
    "image": "https://images.openfoodfacts.org/images/products/762/220/171/7629/front_es.8.400.jpg"
  },
  {
    "id": "galletas-cremicas-queso-12-unidades",
    "name": "Galletas cremicas queso",
    "pack": "12 und",
    "category": "Galleta",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galletas-dino-12-unidades",
    "name": "Galletas Dino",
    "pack": "12 und",
    "category": "Galleta",
    "price": 140.0,
    "description": "Paquete de 12 galletas Dino con sabor a chocolate. Cada galleta tiene forma de moneda con relieve y textura crocante. El empaque amarillo y rojo con diseño infantil las hace ideales para loncheras, meriendas o compartir. Perfectas para niños que disfrutan de galletas dulces y ligeras en cualquier momento del día.",
    "image": "https://images.openfoodfacts.org/images/products/746/758/160/1980/front_en.6.400.jpg"
  },
  {
    "id": "galletas-koko-de-coco-12-und",
    "name": "Galletas Koko de coco",
    "pack": "12 und",
    "category": "Galleta",
    "price": 50.0,
    "description": "Paquete de 12 galletas Koko rellenas de crema de coco. Cada galleta combina una base crujiente tipo oblea con un núcleo suave de coco fresco. Presentadas en envase verde brillante, son ideales para acompañar café, té o como snack durante el día. Perfectas para llevar al trabajo, la escuela o para compartir en casa. Disfruta del sabor clásico del coco en cada bocado.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galletas-oreo-12-und",
    "name": "Galletas Oreo",
    "pack": "12 und",
    "category": "Galleta",
    "price": 210.0,
    "description": "Pack de 12 galletas clásicas con relleno de crema blanca. Galletas redondas de chocolate oscuro con el interior de vainilla suave. Crujientes por fuera y cremosas por dentro, ideales para acompañar un café, té o vaso de leche. Presentación en empaque sellado que mantiene la frescura. Perfectas como merienda rápida, para compartir en la oficina o para incluir en loncheras. Disfrútalas solas o acompañadas.",
    "image": "https://images.openfoodfacts.org/images/products/762/220/140/7308/front_es.12.400.jpg"
  },
  {
    "id": "galletas-princesa-9-un",
    "name": "Galletas princesa",
    "pack": "9 und",
    "category": "Galleta",
    "price": 55.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galletas-ritz-sabor-a-queso-12-paquetes-360-g",
    "name": "Galletas Ritz sabor a queso",
    "pack": "12 paquetes, 360 g",
    "category": "Galleta",
    "price": 210.0,
    "description": "Galletas saladas Ritz con sabor a queso en presentación de 12 paquetes individuales. Cada paquete contiene 4 galletas con un relleno cremoso de queso. Totalizan 360 gramos de producto. Con solo 150 calorías por porción, son ideales para llevar en la lonchera, comer en el trabajo o disfrutar como snack en cualquier momento. Sus formas redondas perforadas las hacen crujientes y ligeras. Perfectas para acompañar tus meriendas o compartir.",
    "image": "https://images.openfoodfacts.org/images/products/762/220/235/3321/front_es.3.400.jpg"
  },
  {
    "id": "galletas-saltinas-12-und",
    "name": "Galletas Saltinas",
    "pack": "12 und",
    "category": "Galleta",
    "price": 50.0,
    "description": "Paquete de galletas saltinas con 12 unidades. Galletas crujientes y saladas, ideales para acompañar sopas, caldos o quesos. Presentación en empaque rojo y azul que mantiene el producto fresco. Perfectas para llevar en la lonchera, como snack rápido o para servir en la mesa durante las comidas. Versátil y práctica para toda la familia.",
    "image": "https://images.openfoodfacts.org/images/products/002/354/570/4141/front_en.3.400.jpg"
  },
  {
    "id": "galletas-taw-taw-bite-caja-24-und",
    "name": "Galletas Taw Taw Bite",
    "pack": "caja 24 und",
    "category": "Galleta",
    "price": 100.0,
    "description": "Caja con 24 paquetes individuales de galletas Taw Taw Bite. Cada paquete contiene galletas de chocolate con relleno de crema. Presentación en diferentes sabores identificados por colores: azul, rojo, verde y rosado. Formato ideal para compartir, llevar al trabajo o distribuir en casa. Perfecto para meriendas, loncheras escolares o como snack rápido durante el día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galletas-trio-6-limon-12-und",
    "name": "Galletas Trio 6 limón",
    "pack": "12 und",
    "category": "Galleta",
    "price": 100.0,
    "description": "Galletas crema Trio 6 con sabor a limón. Presentación de 12 paquetes individuales. Cada galleta tiene un relleno de crema con sabor a limón entre dos obleas crujientes de vainilla. Perfectas para compartir, llevar en la lonchera o disfrutar como merienda. Textura crujiente y sabor cítrico fresco que combina bien con café, té o cualquier bebida. Ideal para quienes buscan un snack práctico y con buen gusto.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galletas-twinnies-12-und",
    "name": "Galletas Twinnies",
    "pack": "12 und",
    "category": "Galleta",
    "price": 50.0,
    "description": "Pack de 12 galletas Twinnies en tres sabores: original, chocolate y fresa. Galletas crujientes con textura característica, presentadas en envases de colores vibrantes (azul, morado y rojo). Cada unidad es ligera y portátil. Ideal para meriendas, desayunos o como snack durante el día. Disfrútalas solas o acompañadas de café, té o leche.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "galletas-wafer-10-und",
    "name": "Galletas Wafer",
    "pack": "10 und",
    "category": "Galleta",
    "price": 85.0,
    "description": "Pack de 10 galletas wafer en tres sabores: fresa, lima y vainilla. Cada galleta combina capas crujientes de wafer con relleno cremoso. Son ligeras y prácticas para comer en cualquier momento: en la merienda, con café o como snack. Vienen en empaque individual que facilita guardarlas o llevarlas contigo. Ideales para disfrutar solo o compartir con la familia.",
    "image": "https://images.openfoodfacts.org/images/products/746/734/033/8898/front_en.10.400.jpg"
  },
  {
    "id": "tonito-ajo-integral-25-unidades",
    "name": "Toñito ajo / integral",
    "pack": "25 und",
    "category": "Galleta",
    "price": 200.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "gelatina-estrella-55-unidades",
    "name": "Gelatina estrella",
    "pack": "55 und",
    "category": "Gelatinas",
    "price": 390.0,
    "image": "https://images.openfoodfacts.org/images/products/073/525/700/3039/front_es.6.400.jpg"
  },
  {
    "id": "gelatina-mini-pote-100-unidades",
    "name": "Gelatina mini pote",
    "pack": "100 und",
    "category": "Gelatinas",
    "price": 280.0,
    "image": "https://images.openfoodfacts.org/images/products/066/556/100/2278/front_en.3.400.jpg"
  },
  {
    "id": "gelatina-snackitos-50-unidades",
    "name": "Gelatina snackitos",
    "pack": "50 und",
    "category": "Gelatinas",
    "price": 160.0,
    "description": "Paquete de 50 gelatinas de imitación tipo caramelo con sabores surtidos y trocitos de coco. Cada pieza tiene forma redondeada y colores vibrantes que varían entre naranja, rojo, verde y otros tonos de frutas. Vienen en presentación individual dentro del empaque. Con sabores variados incluidos en la mezcla. Contenido neto: 250 g aproximadamente. Ideal para compartir, regalar o disfrutar como dulce de consumo diario.",
    "image": "https://images.openfoodfacts.org/images/products/073/525/700/3039/front_es.6.400.jpg"
  },
  {
    "id": "gelatinas-estrella-36-unidades",
    "name": "Gelatinas estrella",
    "pack": "36 und",
    "category": "Gelatinas",
    "price": 240.0,
    "description": "Frasco con 36 gelatinas de frutas surtidas en diferentes sabores: piña, fresa, uva, durazno, mango y manzana. Cada gelatina tiene forma de gota con colores vibrantes que representan su sabor. Vienen en un recipiente de plástico con tapa morada hermética. Perfectas para fiestas, cumpleaños, bolsas de sorpresas o como golosina diaria. Ideal para compartir en familia o regalar a niños.",
    "image": "https://images.openfoodfacts.org/images/products/073/525/700/3039/front_es.6.400.jpg"
  },
  {
    "id": "gelatinas-mini-100-unidades",
    "name": "Gelatinas mini",
    "pack": "100 und",
    "category": "Gelatinas",
    "price": 225.0,
    "description": "Pack de 100 gelatinas mini en variados sabores frutales: piña, fresa, uva y pomelo. Presentación individual en sobres pequeños, ideal para repartir, vender al público o usar en fiestas y eventos. Cada gelatina trae el colorido de la fruta en su sabor: amarillo intenso, rojo brillante, morado profundo y rosa suave. Perfectas para dulcerías, revendedores o celebraciones donde necesites servir postres rápidos y sin preparación.",
    "image": "https://images.openfoodfacts.org/images/products/073/525/700/3039/front_es.6.400.jpg"
  },
  {
    "id": "bastones-de-navidad-12-und",
    "name": "Bastones de navidad",
    "pack": "12 und",
    "category": "General",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Candy_cane.jpg/500px-Candy_cane.jpg"
  },
  {
    "id": "pali-chips-30-unidades",
    "name": "Pali chips",
    "pack": "30 und",
    "category": "General",
    "price": 100.0
  },
  {
    "id": "sal-refisal-25-paquetitos-de-1-libra",
    "name": "Sal refisal",
    "pack": "25 paquetitos de 1 libra",
    "category": "General",
    "price": 325.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Table_salt_with_salt_shaker_V1.jpg/500px-Table_salt_with_salt_shaker_V1.jpg"
  },
  {
    "id": "sopa-kinsu-24-unidades",
    "name": "Sopa kinsu",
    "pack": "24 und",
    "category": "General",
    "price": 500.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a8/Lobster_instant_noodle.jpg/500px-Lobster_instant_noodle.jpg"
  },
  {
    "id": "yani-chips-yaniquequitos-15-unidades",
    "name": "Yani chips yaniquequitos",
    "pack": "15 und",
    "category": "General",
    "price": 120.0
  },
  {
    "id": "gomitas-docigoma-30-un",
    "name": "Gomitas docigoma",
    "pack": "30 und",
    "category": "Gomitas",
    "price": 250.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "gomitas-fresitas",
    "name": "Gomitas Fresitas",
    "pack": null,
    "category": "Gomitas",
    "price": 100.0,
    "description": "Gomitas de fresa en presentación individual. Cada bolsa contiene gomitas rojas con forma de fresa y sabor a fresa natural. El empaque es resistente y fácil de abrir, ideal para llevar en la mochila, bolso o consumir en cualquier momento. Perfecto como snack dulce para niños y adultos, o para vender por unidad en tienda o puesto.",
    "image": "https://images.openfoodfacts.org/images/products/770/299/304/1284/front_es.7.400.jpg"
  },
  {
    "id": "gomitas-jojo-jelly-dentaduras",
    "name": "Gomitas Jojo Jelly dentaduras",
    "pack": null,
    "category": "Gomitas",
    "price": 280.0,
    "description": "Gomitas de gelatina con sabor a frutas en forma de dentaduras rojas y blancas. Presentadas en envase transparente de 1 kg aproximadamente, contienen piezas individuales que imitan dientes con colores contrastantes. Suave textura de jelly, ideal para fiestas infantiles, bolsas de golosinas o como detalle decorativo. Perfecto para sorpresas en cumpleaños, eventos temáticos de Halloween o simplemente para disfrutar como caramelo diario.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "gomitas-jojo-jelly-tiras-acidas-caja",
    "name": "Gomitas Jojo Jelly tiras ácidas",
    "pack": "caja",
    "category": "Gomitas",
    "price": 270.0,
    "description": "Gomitas en forma de tiras con sabor a fresa y cobertura ácida. Presentación de 60 piezas en empaque transparente. Cada tira tiene textura suave y un toque agrio en la superficie que da un contraste de sabores. Ideal para disfrutar como snack dulce y ácido, compartir en reuniones o regalar a quien disfrute de las gomitas con ese toque ácido característico.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "gomitas-lengueta",
    "name": "Gomitas Lengüeta",
    "pack": null,
    "category": "Gomitas",
    "price": 145.0,
    "description": "Gomitas lengüeta con sabores y colores variados: rojo, verde, amarillo y azul. Cada tira tiene textura granulada y brillante, ideal para quien disfruta de caramelos masticables con múltiples sabores. Perfectas para compartir, como complemento en fiestas o para satisfacer un antojo dulce en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "gomitas-ositos-24-un",
    "name": "Gomitas ositos",
    "pack": "24 und",
    "category": "Gomitas",
    "price": 190.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "jelaxy-cocodrilo",
    "name": "Jelaxy cocodrilo",
    "pack": null,
    "category": "Gomitas",
    "price": 290.0,
    "description": "Gomitas en forma de cocodrilo con sabores a frutas variadas. Cada pieza combina colores vibrantes: verde, amarillo, rojo y naranja, con texturas blandas y masticables. Vienen en empaque individual con cierre hermético que mantiene el producto fresco. Ideales para disfrutar como snack dulce, compartir con amigos o incluir en loncheras. Perfectas para cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "jelaxy-lengua",
    "name": "Jelaxy lengua",
    "pack": null,
    "category": "Gomitas",
    "price": 290.0,
    "description": "Gomitas con forma de lengua y sabor a frutas. Recubiertas con azúcar cristalizado que le da textura crujiente y brillo. Vienen en presentación de bandeja transparente con etiqueta naranja. Producto ideal para disfrutar como dulce casual, compartir en reuniones o regalar a quienes les encanten las gomitas con texturas y sabores frutales variados.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "jelaxy-lengua-verde",
    "name": "Jelaxy lengua verde",
    "pack": null,
    "category": "Gomitas",
    "price": 290.0,
    "description": "Gomita masticable con forma alargada y sabor a lengua verde. Tiene una textura suave y esponjosa cubierta de azúcar granulada que le da un toque crujiente al morder. Presenta un color verde vibrante y se ve fresca en su empaque transparente. Perfecta para disfrutar como dulce casual, compartir con amigos o incluir en bolsas de sorpresas. Ideal para quienes buscan un caramelo con forma divertida y sabor refrescante.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Fale_-_Barcellona_-_194.jpg/500px-Fale_-_Barcellona_-_194.jpg"
  },
  {
    "id": "gatorade-grande-24-unidades",
    "name": "Gatorade grande",
    "pack": "24 und",
    "category": "Hidratante",
    "price": 1150.0,
    "description": "Pack de 24 botellas de bebida deportiva de 591 ml cada una. Presentación en colores rojo y transparente con tapas de rosca naranja. Fórmula con electrolitos y carbohidratos para rehidratación rápida. Ideal para entrenamientos intensos, competencias, días calurosos o actividades físicas prolongadas. Se puede consumir frío directamente de la botella o diluir según preferencia.",
    "image": "https://images.openfoodfacts.org/images/products/005/200/004/4003/front_en.4.400.jpg"
  },
  {
    "id": "generade-12-und",
    "name": "Generade",
    "pack": "12 und",
    "category": "Hidratante",
    "price": 400.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Bottled_Drinks_Donation_to_LVMPD_6.jpg/500px-Bottled_Drinks_Donation_to_LVMPD_6.jpg"
  },
  {
    "id": "generade-pequeno-12-unidades",
    "name": "Generade pequeño",
    "pack": "12 und",
    "category": "Hidratante",
    "price": 210.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Bottled_Drinks_Donation_to_LVMPD_6.jpg/500px-Bottled_Drinks_Donation_to_LVMPD_6.jpg"
  },
  {
    "id": "oferta-generade-3-x-100",
    "name": "Oferta Generade",
    "pack": "3 x 100",
    "category": "Hidratante",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Bottled_Drinks_Donation_to_LVMPD_6.jpg/500px-Bottled_Drinks_Donation_to_LVMPD_6.jpg",
    "offer": true
  },
  {
    "id": "jugo-de-naranja-en-botella-paquete-12-und",
    "name": "Jugo de naranja en botella",
    "pack": "paquete 12 und",
    "category": "Jugo",
    "price": 175.0,
    "description": "Paquete de 12 botellas de jugo de naranja con etiqueta azul. Cada botella contiene jugo listo para beber, con color amarillo natural. Formato en pack individual, ideal para llevar o distribuir en casa. Perfecto para desayunos, colaciones o para tener siempre a mano. Contenido suficiente para toda la semana o para compartir con la familia.",
    "image": "https://images.openfoodfacts.org/images/products/249/443/802/3904/front_es.6.400.jpg"
  },
  {
    "id": "jugo-frutop-paquete-24-und",
    "name": "Jugo frutop",
    "pack": "paquete 24 und",
    "category": "Jugo",
    "price": 325.0,
    "description": "Paquete de 24 botellas de refresco de naranja. Bebida de color amarillo intenso, lista para servir en reuniones, eventos o consumo diario. Cada botella mantiene el sabor refrescante de la naranja natural. Ideal para acompañar comidas, fiestas familiares o simplemente para tener en casa siempre disponible. Presentación práctica que rinde para varias ocasiones.",
    "image": "https://images.openfoodfacts.org/images/products/746/106/309/7162/front_en.3.400.jpg"
  },
  {
    "id": "jugo-frutop-200-ml-six-pack",
    "name": "Jugo frutop 200 ML",
    "pack": "six pack",
    "category": "Jugo",
    "price": 110.0,
    "image": "https://images.openfoodfacts.org/images/products/746/106/309/7162/front_en.3.400.jpg"
  },
  {
    "id": "jugo-jumex-caja-24-und",
    "name": "Jugo Jumex",
    "pack": "caja 24 und",
    "category": "Jugo",
    "price": 440.0,
    "description": "Pack de 6 nectares Jumex de 200 ml cada uno. Elige entre tres sabores: fresa-plátano, pera o manzana. Bebida refrescante con vitamina C, ideal para la escuela, el hogar o cualquier momento del día. Cada envase trae ilustraciones coloridas. Producto nutritivo que acompaña tu rutina diaria con sabor natural y refrescante.",
    "image": "https://images.openfoodfacts.org/images/products/750/101/310/3151/front_en.5.400.jpg"
  },
  {
    "id": "jugo-jumex-six-pack",
    "name": "Jugo Jumex",
    "pack": "six pack",
    "category": "Jugo",
    "price": 115.0,
    "description": "Pack de 6 nectares Jumex con tres sabores: fresa-plátano, pera y manzana. Cada presentación de 200 ml contiene vitamina C y es refrescante para toda la familia. Los envases muestran frutas frescas y personajes infantiles en diseño atractivo. Con sabor natural de frutas, ideal para acompañar desayunos, almuerzos o llevar a la escuela. Proporciona hidratación nutritiva en cualquier momento del día.",
    "image": "https://images.openfoodfacts.org/images/products/750/101/310/3151/front_en.5.400.jpg"
  },
  {
    "id": "jugo-petit-24-unidades-caja",
    "name": "Jugo petit",
    "pack": "24 und caja",
    "category": "Jugo",
    "price": 480.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Soft_drinks.jpg/500px-Soft_drinks.jpg"
  },
  {
    "id": "jugo-petit-six-pack",
    "name": "Jugo petit",
    "pack": "six pack",
    "category": "Jugo",
    "price": 120.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Soft_drinks.jpg/500px-Soft_drinks.jpg"
  },
  {
    "id": "jugo-rica-500-ml-mediano",
    "name": "Jugo rica",
    "pack": "500 ml mediano",
    "category": "Jugo",
    "price": 980.0,
    "image": "https://images.openfoodfacts.org/images/products/107/687/410/0008/front_en.3.400.jpg"
  },
  {
    "id": "jugo-rica-200-ml-caja-24-und",
    "name": "Jugo Rica 200 ml",
    "pack": "caja 24 und",
    "category": "Jugo",
    "price": 520.0,
    "description": "Pack de 24 jugos Rica de 200 ml cada uno en tres sabores: Pera, Naranja y Fresa con Kiwi. Hecho con fruta real y enriquecido con vitamina C. Presentación práctica en tetra pack individual, ideal para llevar a la escuela, el trabajo o el hogar. Sin conservantes artificiales. Refresca al instante con un sabor natural que acompaña tus días. Perfecto para toda la familia en cualquier momento.",
    "image": "https://images.openfoodfacts.org/images/products/107/687/410/0008/front_en.3.400.jpg"
  },
  {
    "id": "jugo-rica-200-ml-six-pack",
    "name": "Jugo Rica 200 ml",
    "pack": "six pack",
    "category": "Jugo",
    "price": 130.0,
    "description": "Pack de 6 jugos Rica de 200 ml cada uno, con tres sabores: pera, naranja y fresa con kiwi. Hecho con fruta real y enriquecido con vitamina C. Presentación práctica en tetra pack, ideal para llevar a la escuela, trabajo u hogar. Refrescante y natural, sin sabor artificial. Perfecto para acompañar cualquier momento del día o incluir en la lonchera.",
    "image": "https://images.openfoodfacts.org/images/products/107/687/410/0008/front_en.3.400.jpg"
  },
  {
    "id": "jugo-santa-mediano-18-un",
    "name": "Jugo Santa mediano",
    "pack": "18 und",
    "category": "Jugo",
    "price": 620.0,
    "description": "Pack de 18 jugos medianos de 330 ml cada uno. Variedad de sabores naturales: fresa chinola, melocotón, pera, manzana y cóctel de frutas. Bebidas refrescantes elaboradas con ingredientes naturales, sin colorantes artificiales. Ideales para el consumo diario, eventos o para mantener en casa. Perfecto para toda la familia, ya sea en el desayuno, almuerzo o como bebida refrescante en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Soft_drinks.jpg/500px-Soft_drinks.jpg"
  },
  {
    "id": "jugo-santal-caja-24-und",
    "name": "Jugo Santal",
    "pack": "caja 24 und",
    "category": "Jugo",
    "price": 480.0,
    "description": "Pack de 24 jugos Santal de 200 ml cada uno con tres sabores deliciosos: pera, cóctel de frutas y manzana. Cada presentación incluye vitaminas y nutrientes naturales, sin conservantes artificiales. Refrescante y práctico para toda la familia, ideal para llevar a la escuela, el trabajo o disfrutar en casa. Con formato compacto y fácil de guardar, perfecto para tener siempre a mano un jugo natural durante tu día.",
    "image": "https://images.openfoodfacts.org/images/products/560/308/900/8742/front_en.3.400.jpg"
  },
  {
    "id": "jugo-santal-six-pack",
    "name": "Jugo Santal",
    "pack": "six pack",
    "category": "Jugo",
    "price": 125.0,
    "description": "Pack de 6 jugos Santal de 200 ml cada uno. Elige entre tres sabores naturales: pera, cóctel de frutas y manzana. Elaborados con vitaminas y nutrientes, refrescantes e ideales para acompañar el día en casa o la escuela. Presentación práctica y compacta, perfecta para llevar o servir en familia. Disfruta de tres deliciosos sabores en cada cajita.",
    "image": "https://images.openfoodfacts.org/images/products/560/308/900/8742/front_en.3.400.jpg"
  },
  {
    "id": "jugo-ya-12-sobre",
    "name": "Jugo ya",
    "pack": "12 sobre",
    "category": "Jugo",
    "price": 150.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Soft_drinks.jpg/500px-Soft_drinks.jpg"
  },
  {
    "id": "jumex-fresh-caja-24-und",
    "name": "Jumex Fresh",
    "pack": "caja 24 und",
    "category": "Jugo",
    "price": 390.0,
    "description": "Pack de 24 jugos Jumex Fresh en presentación de 200 ml cada uno. Disponible en tres sabores: fresa, manzana y uva. Bebida refrescante elaborada con fruta real y enriquecida con vitamina C. Ideal para acompañar el desayuno, la escuela o cualquier momento del día. Mantén tu hidratación con un jugo nutritivo y delicioso en cada sorbo.",
    "image": "https://images.openfoodfacts.org/images/products/750/101/310/3151/front_en.5.400.jpg"
  },
  {
    "id": "jumex-fresh-six-pack",
    "name": "Jumex Fresh",
    "pack": "six pack",
    "category": "Jugo",
    "price": 100.0,
    "description": "Pack de 6 jugos Jumex Fresh de 200 ml cada uno en tres sabores: fresa, manzana y uva. Bebidas refrescantes elaboradas con fruta real y enriquecidas con vitamina C. Cada envase presenta un sabor diferente para variar durante el día. Ideal para acompañar la escuela, el trabajo o cualquier momento en que necesites una bebida frutal natural. Mantén tu hidratación con el mejor sabor.",
    "image": "https://images.openfoodfacts.org/images/products/750/101/310/3151/front_en.5.400.jpg"
  },
  {
    "id": "biberones-bolitas-comestible-20-unidades",
    "name": "Biberones bolitas comestible",
    "pack": "20 und",
    "category": "Juguetes",
    "price": 160.0,
    "options": [
      "Rosado",
      "Azul",
      "Amarillo",
      "Rojo",
      "Blanco",
      "Fucsia",
      "Celeste"
    ]
  },
  {
    "id": "burbuja-20-unidades",
    "name": "Burbuja",
    "pack": "20 und",
    "category": "Juguetes",
    "price": 160.0
  },
  {
    "id": "burbuja-24-und",
    "name": "Burbuja",
    "pack": "24 und",
    "category": "Juguetes",
    "price": 190.0
  },
  {
    "id": "burbuja-30-unidades",
    "name": "Burbuja",
    "pack": "30 und",
    "category": "Juguetes",
    "price": 220.0
  },
  {
    "id": "carrito-chicle-30-unidades",
    "name": "Carrito + chicle",
    "pack": "30 und",
    "category": "Juguetes",
    "price": 220.0
  },
  {
    "id": "carrito-misil-bolitas-comestible-30-unidades",
    "name": "Carrito misil + bolitas comestible",
    "pack": "30 und",
    "category": "Juguetes",
    "price": 220.0
  },
  {
    "id": "choco-rica-caja-24-unidades",
    "name": "Choco rica",
    "pack": "caja 24 und",
    "category": "Lactosa",
    "price": 700.0,
    "image": "https://images.openfoodfacts.org/images/products/079/033/006/1023/front_en.3.400.jpg"
  },
  {
    "id": "choco-rica-six-pack",
    "name": "Choco rica",
    "pack": "six pack",
    "category": "Lactosa",
    "price": 175.0,
    "image": "https://images.openfoodfacts.org/images/products/079/033/006/1023/front_en.3.400.jpg"
  },
  {
    "id": "leche-250-ml-six-pack",
    "name": "Leche 250 ML",
    "pack": "six pack",
    "category": "Lactosa",
    "price": 165.0,
    "image": "https://images.openfoodfacts.org/images/products/843/332/901/8685/front_es.13.400.jpg"
  },
  {
    "id": "malta-morena-8oz-six-pack",
    "name": "Malta morena 8oz",
    "pack": "six pack",
    "category": "Maltas",
    "price": 175.0,
    "image": "https://images.openfoodfacts.org/images/products/74650309/front_en.6.400.jpg"
  },
  {
    "id": "malta-morena-lata-8-oz-six-pack",
    "name": "Malta morena lata 8 Oz",
    "pack": "six pack",
    "category": "Maltas",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/74650309/front_en.6.400.jpg"
  },
  {
    "id": "mani-japones-12-unidades",
    "name": "Mani Japones",
    "pack": "12 und",
    "category": "Mani",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/074/875/700/5410/front_fr.3.400.jpg"
  },
  {
    "id": "mani-limon-12-unidades",
    "name": "Maní limón",
    "pack": "12 und",
    "category": "Mani",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/744/100/571/1813/front_en.4.400.jpg"
  },
  {
    "id": "mani-mix-morado-12-unidades",
    "name": "Mani Mix Morado",
    "pack": "12 und",
    "category": "Mani",
    "price": 150.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Roasted_Peanuts_with_shell.jpg/500px-Roasted_Peanuts_with_shell.jpg"
  },
  {
    "id": "mani-sal-12-und",
    "name": "Mani sal",
    "pack": "12 und",
    "category": "Mani",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/076/057/309/4140/front_en.3.400.jpg"
  },
  {
    "id": "conconete-dolly-16-unidades",
    "name": "Conconete Dolly",
    "pack": "16 und",
    "category": "Masitas",
    "price": 195.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Koekjestrommel_open.jpg/500px-Koekjestrommel_open.jpg"
  },
  {
    "id": "mantecados-30-unidades",
    "name": "Mantecados",
    "pack": "30 und",
    "category": "Masitas",
    "price": 110.0,
    "image": "https://images.openfoodfacts.org/images/products/002/296/100/1117/front_en.3.400.jpg"
  },
  {
    "id": "masmelo-navidad",
    "name": "Masmelo navidad",
    "pack": null,
    "category": "Masmelo",
    "price": 75.0,
    "description": "Bolsa de masmellos navideños en colores rosa, blanco y verde. Estos esponjosos dulces tienen una textura suave y ligera, ideales para compartir en la época festiva. Vienen en una presentación especial con diseño navideño que los hace perfectos para regalar o disfrutar en reuniones familiares. Pesa aproximadamente 500 gramos. Los masmellos son un clásico para fiestas, postres caseros o simplemente para comer como golosina durante las celebraciones de fin de año.",
    "image": "https://images.openfoodfacts.org/images/products/076/020/300/0374/front_en.9.400.jpg"
  },
  {
    "id": "next-linea-24-unidades",
    "name": "Next línea",
    "pack": "24 und",
    "category": "Masticable",
    "price": 150.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/13/HardCandy.jpg/500px-HardCandy.jpg"
  },
  {
    "id": "menta-bianchy-100-unidades-10",
    "name": "Menta bianchy  + 10",
    "pack": "100 und",
    "category": "Menta",
    "price": 190.0,
    "description": "Caramelos de menta con sabor a chocolate blanco. Presentación de 100 unidades más 10 de regalo. Cada caramelo tiene una textura suave y un equilibrio entre el frescor de la menta y la dulzura del chocolate blanco. Formato ideal para tiendas, kioscos o consumo familiar. Úsalos para endulzar momentos, regalar o vender al detalle.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-candy-240-unidades",
    "name": "Menta candy",
    "pack": "240 und",
    "category": "Menta",
    "price": 210.0,
    "description": "Bolsa de caramelos de menta con 240 unidades de variados sabores frutales. Este surtido incluye caramelos duros en diferentes colores y presentaciones, ideal para compartir en familia o para tener en casa. Cada unidad viene envuelta individualmente, lo que facilita su consumo y conservación. Perfecta para fiestas, eventos, regalos o simplemente para disfrutar de un caramelo refrescante en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-chiclin-100-unidades",
    "name": "Menta chiclin",
    "pack": "100 und",
    "category": "Menta",
    "price": 145.0,
    "description": "Paquete de 100 chicles de menta con sabor a cereza y goma de mascar. Presentación en bolsa roja con diseño tradicional de confitería. Cada chicle tiene forma redonda y envoltorio individual. Contiene confitería americana de sabor intenso. Peso neto: 640 g (19.04 oz). Perfectos para refrescar el aliento, disfrutar entre comidas o regalar. Ideal para tiendas, kioscos o consumo personal.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-chiclin-mix-100-unidades",
    "name": "Menta chiclin mix",
    "pack": "100 und",
    "category": "Menta",
    "price": 145.0,
    "description": "Bolsa con 100 unidades de caramelo relleno de chicle con sabor a menta. Cada pieza combina un caramelo duro exterior con goma de mascar en el interior, ideal para disfrutar de dos texturas en una. Presenta variedad de sabores adicionales como coco, mango, chocolate y dulce de leche. Peso neto: 540 g. Perfecto para compartir, regalar o mantener a mano como golosina diaria.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-chiclin-sabor-menta-100-unidades",
    "name": "Menta chiclin sabor menta",
    "pack": "100 und",
    "category": "Menta",
    "price": 145.0,
    "description": "Paquete de 100 chicles de menta con sabor refrescante. Cada chicle tiene ese toque de menta que refresca el aliento y la boca. Viene en presentación grande, ideal para compartir, regalar o tener siempre a mano. El empaque azul y verde es fácil de reconocer. Perfecto para después de comer, para refrescarte durante el día o para ofrecer a amigos y familia.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-de-cafe-100-unidades",
    "name": "Menta de café",
    "pack": "100 und",
    "category": "Menta",
    "price": 120.0,
    "description": "Paquete de 100 mentas de café con caramelo duro. Cada pieza tiene un sabor intenso a café combinado con dulce de caramelo, ideal para refrescar el aliento después de las comidas o durante el día. El empaque protege la calidad de cada ment a. Perfectas para llevar en el bolso, compartir en la oficina o tener siempre a mano cuando necesites un dulce con sabor a café.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-ecla",
    "name": "Menta ecla",
    "pack": null,
    "category": "Menta",
    "price": 120.0,
    "description": "Caramelos de menta con envase de plástico transparente. Cada caramelo tiene un empaque individual verde con el logo de la marca. Perfectos para refrescar tu aliento después de las comidas o durante el día. Esta presentación de menta ecla es ideal para llevar en tu bolso, compartir en familia o tener siempre a mano cuando necesites un dulce con sabor a menta pura. Excelente opción para después de comer.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-fruti-fresa-150-unidades",
    "name": "Menta Fruti fresa",
    "pack": "150 und",
    "category": "Menta",
    "price": 145.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-hall-100-unidades",
    "name": "Menta hall",
    "pack": "100 und",
    "category": "Menta",
    "price": 155.0,
    "description": "Caramelos duros de menta con sabor extra fuerte, mentol y eucalipto en presentación de 100 piezas. Cada golosina ofrece un frescor intenso e inmediato que persiste en la boca. Viene en bolsa práctica cerrada. Ideal para refrescar el aliento durante el día, compartir en casa u ofrecer en eventos. Disfruta de una sensación de frescura prolongada con cada caramelo.",
    "image": "https://images.openfoodfacts.org/images/products/762/220/224/7316/front_en.3.400.jpg"
  },
  {
    "id": "menta-ibon",
    "name": "Menta ibon",
    "pack": null,
    "category": "Menta",
    "price": 250.0,
    "description": "Caramelos de menta ibon en presentación de 200 piezas. Empaque rosa con diseño frutal que muestra frutas coloridas como plátanos y fresas. Cada caramelo es pequeño y redondo, ideal para llevar en bolsillo o bolsa. Sabor fresco y refrescante de menta que deja un aliento limpio. Perfecto para después de las comidas, como dulce de mano o para compartir en casa, oficina o reuniones sociales.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-panca-anis",
    "name": "Menta panca anís",
    "pack": null,
    "category": "Menta",
    "price": 100.0,
    "description": "Caramelos de anís en presentación familiar. Cada caramelo viene envuelto individualmente para mantener su frescura. Sabor tradicional de anís con textura dura que se disuelve lentamente en la boca. Ideal para después de las comidas, como dulce de mesa o para compartir. Perfecto para quienes disfrutan de caramelos con sabor clásico y duradero.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-panca-canela",
    "name": "Menta panca canela",
    "pack": null,
    "category": "Menta",
    "price": 100.0,
    "description": "Caramelos de canela en presentación de bolsa. Estos dulces tienen un sabor intenso a canela, ideal para refrescar el aliento o disfrutar entre comidas. La bolsa contiene múltiples caramelos individuales de color rojo oscuro. Perfectos para llevar en tu bolso, compartir con amigos o tener en casa para cuando tengas antojo de algo dulce con ese toque cálido y picante de la canela.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-panca-frutas",
    "name": "Menta panca frutas",
    "pack": null,
    "category": "Menta",
    "price": 100.0,
    "description": "Caramelos duros de menta con sabores de frutas variadas. Cada pieza combina el toque refrescante de la menta con notas de fresa, naranja y otros sabores tradicionales. Presentados en bolsa transparente, son ideales para después de las comidas, para refrescar el aliento o simplemente como golosina. Perfectos para llevar contigo o compartir en familia.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-panca-verde",
    "name": "Menta panca verde",
    "pack": null,
    "category": "Menta",
    "price": 100.0,
    "description": "Bolsa de caramelos de menta verde Panca. Presentación familiar con múltiples unidades individuales envueltas, ideal para compartir o mantener en casa. Cada caramelo tiene sabor intenso a menta fresca que refresca la boca y deja un aliento limpio. Perfecto para después de las comidas, como dulce para picar entre horas o para llevar en tu bolso. La bolsa verde facilita el almacenamiento y conserva la frescura de los caramelos.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "menta-u-bon-und-100",
    "name": "Menta u-bon",
    "pack": "100 und",
    "category": "Menta",
    "price": 100.0,
    "description": "Caramelos de menta con sabores frutales variados. Este paquete contiene piezas individuales de diferentes gustos: fresa, durazno, plátano y más. Cada caramelo tiene una forma redondeada y colores vibrantes que corresponden a su sabor. El empaque rojo transparente permite ver el contenido. Ideal para refrescar tu aliento después de las comidas, como dulce de bolsillo o para compartir. Perfecto para llevar en la cartera o regalar.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "mentas-de-navidad-150-und",
    "name": "Mentas de Navidad",
    "pack": "150 und",
    "category": "Menta",
    "price": 150.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "mentas-de-navidad-50-und",
    "name": "Mentas de navidad",
    "pack": "50 und",
    "category": "Menta",
    "price": 100.0,
    "description": "Mentas navideñas con sabor a menta y caramelo. Presentación de 50 unidades en empaque festivo con diseño de reno. Bajo contenido en azúcar, apto según regulación de salud. Cada menta ofrece un sabor refrescante ideal para después de las comidas o como dulce navideño. Perfecto para compartir en la época de fiestas o regalar en bolsitas pequeñas.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "mentas-mini-choco-mani-100-und",
    "name": "Mentas Mini choco maní",
    "pack": "100 und",
    "category": "Menta",
    "price": 125.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/Peppermint_candy.jpg/500px-Peppermint_candy.jpg"
  },
  {
    "id": "paletas-3-corazones",
    "name": "Paletas 3 corazones",
    "pack": null,
    "category": "Paletas",
    "price": 190.0,
    "description": "Paletas con forma de corazón en color rojo brillante. Cada paquete contiene 40 unidades de caramelo de sabor frutal. Ideales para sorpresas, regalos en San Valentín o para compartir en fiestas y eventos. El envase rojo con diseño de corazones las hace perfectas para decoraciones temáticas. Perfectas para niños y adultos que disfrutan de dulces clásicos.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Multi-coloured_lollipops_in_wrappers%2C_2006.jpg/500px-Multi-coloured_lollipops_in_wrappers%2C_2006.jpg"
  },
  {
    "id": "paletas-arbol-navidad-30-unidades",
    "name": "Paletas árbol navidad",
    "pack": "30 und",
    "category": "Paletas",
    "price": 285.0,
    "description": "Paquete de 30 paletas con forma de árbol navideño. Cada caramelo tiene colores rojo, verde y blanco en capas onduladas, con un palo blanco de plástico. Vienen individuales envueltas en celofán transparente y presentadas en caja de cartón roja con diseño navideño. Perfectas para repartir en fiestas, árboles de navidad, o como detalle durante las celebraciones decembrinas. Ideal para tiendas, eventos escolares o decoración temática.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Multi-coloured_lollipops_in_wrappers%2C_2006.jpg/500px-Multi-coloured_lollipops_in_wrappers%2C_2006.jpg"
  },
  {
    "id": "paletas-mara-cola-40-unidades",
    "name": "Paletas mara cola",
    "pack": "40 und",
    "category": "Paletas",
    "price": 190.0,
    "description": "Paquete de 40 paletas sabor cola en formato de botella. Cada paleta tiene un tamaño compacto ideal para llevar. El color rojo oscuro es característico del sabor cola. Vienen en presentación individual envueltas, perfectas para repartir en fiestas, eventos o como golosina de consumo diario. Producto económico para familias o para vender al detalle.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Multi-coloured_lollipops_in_wrappers%2C_2006.jpg/500px-Multi-coloured_lollipops_in_wrappers%2C_2006.jpg"
  },
  {
    "id": "paletas-navidenas-30-unidades",
    "name": "Paletas navideñas",
    "pack": "30 und",
    "category": "Paletas",
    "price": 285.0,
    "description": "Pack de 30 paletas navideñas con personajes festivos. Incluye muñecos de nieve con gorro rojo, galletas de jengibre, Papá Noel, y árboles de Navidad en naranja, blanco, rojo y verde. Cada paleta viene envuelta individualmente en plástico transparente, lista para regalar o decorar. Perfectas para fiestas navideñas, bolsas de dulces, árboles de Navidad o como sorpresas en celebraciones de fin de año.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Multi-coloured_lollipops_in_wrappers%2C_2006.jpg/500px-Multi-coloured_lollipops_in_wrappers%2C_2006.jpg"
  },
  {
    "id": "paletas-tipitin-beso-24-und",
    "name": "Paletas Tipitin Beso",
    "pack": "24 und",
    "category": "Paletas",
    "price": 80.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Multi-coloured_lollipops_in_wrappers%2C_2006.jpg/500px-Multi-coloured_lollipops_in_wrappers%2C_2006.jpg"
  },
  {
    "id": "palomitas-de-colores-12-unidades",
    "name": "Palomitas de colores",
    "pack": "12 und",
    "category": "Palomitas",
    "price": 50.0,
    "image": "https://images.openfoodfacts.org/images/products/841/185/956/2717/front_en.3.400.jpg"
  },
  {
    "id": "palomitas-rico-pac",
    "name": "Palomitas rico pac",
    "pack": null,
    "category": "Palomitas",
    "price": 90.0,
    "image": "https://images.openfoodfacts.org/images/products/841/185/956/2717/front_en.3.400.jpg"
  },
  {
    "id": "lapiz-36-und",
    "name": "Lápiz",
    "pack": "36 und",
    "category": "Productos gastables",
    "price": 140.0,
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Pencils_upright.png"
  },
  {
    "id": "lapiz-cero-36-unidades",
    "name": "Lápiz cero",
    "pack": "36 und",
    "category": "Productos gastables",
    "price": 195.0,
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c7/Pencils_upright.png"
  },
  {
    "id": "coca-cola-1-litro-6-und",
    "name": "Coca cola 1 litro",
    "pack": "6 und",
    "category": "Refresco",
    "price": 300.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Cocacola_Soft_Drink.jpg/500px-Cocacola_Soft_Drink.jpg"
  },
  {
    "id": "coca-cola-2-litros-6-unidades",
    "name": "Coca cola 2 litros",
    "pack": "6 und",
    "category": "Refresco",
    "price": 460.0,
    "description": "Pack de 6 botellas de refresco de 2 litros cada una. Bebida carbonatada de sabor original, refrescante y lista para servir. Cada botella contiene líquido oscuro en envase de plástico con etiqueta roja característica. Ideal para acompañar comidas, reuniones familiares o para tener en casa. Perfecto cuando necesitas cantidad suficiente para varios días o para compartir con grupo.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Cocacola_Soft_Drink.jpg/500px-Cocacola_Soft_Drink.jpg"
  },
  {
    "id": "coca-cola-400-ml-12-un",
    "name": "Coca cola 400 ML",
    "pack": "12 und",
    "category": "Refresco",
    "price": 300.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Cocacola_Soft_Drink.jpg/500px-Cocacola_Soft_Drink.jpg"
  },
  {
    "id": "coca-cola-pequena-250-ml-12-un",
    "name": "Coca cola pequeña 250 ML",
    "pack": "12 und",
    "category": "Refresco",
    "price": 175.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7e/Cocacola_Soft_Drink.jpg/500px-Cocacola_Soft_Drink.jpg"
  },
  {
    "id": "kola-real-200-ml-para-vender-a-15-24-unidades",
    "name": "Kola Real 200 ML Para Vender A 15",
    "pack": "24 und",
    "category": "Refresco",
    "price": 235.0,
    "options": [
      "Cola",
      "Rojo",
      "Uva",
      "Naranja",
      "Merengue",
      "Piña",
      "Limon",
      "Manzana"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "kola-real-296-ml-para-vender-a-20-24-unidades",
    "name": "Kola Real 296 ML Para Vender A 20",
    "pack": "24 und",
    "category": "Refresco",
    "price": 325.0,
    "options": [
      "Cola",
      "Rojo",
      "Uva",
      "Merengue",
      "Naranja",
      "Piña",
      "Manzana",
      "Limon"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "kola-real-de-30",
    "name": "Kola real de 30",
    "pack": null,
    "category": "Refresco",
    "price": 235.0,
    "options": [
      "Uva",
      "Rojo",
      "Manzana",
      "Merengue",
      "Limón",
      "Naranja",
      "Negro",
      "Piña"
    ],
    "description": "Pack de 30 botellas de refresco cola de 400 ml cada una. Bebida carbonatada con sabor a cola clásico, presentada en botellas de vidrio oscuro con etiqueta roja y verde. Ideal para abastecer eventos, reuniones familiares o para consumo regular en casa. Cada botella mantiene el sabor refrescante y burbujeante característico. Perfecta para servir fría en cualquier ocasión.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "kola-real-litro",
    "name": "Kola Real Litro",
    "pack": null,
    "category": "Refresco",
    "price": 365.0,
    "options": [
      "Cola",
      "Uva",
      "Naranja",
      "Rojo"
    ],
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "oferta-enerup-3-x-100",
    "name": "Oferta Enerup 3 X 100",
    "pack": null,
    "category": "Refresco",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg",
    "offer": true
  },
  {
    "id": "refresco-cola-en-botella-paquete-24-und",
    "name": "Refresco cola en botella",
    "pack": "paquete 24 und",
    "category": "Refresco",
    "price": 235.0,
    "description": "Paquete de 24 botellas de refresco cola. Bebida refrescante con sabor clásico, ideal para reuniones, eventos o consumo diario. Cada botella mantiene el producto frío y carbonatado. Presentación práctica en empaque múltiple que rinde para toda la familia o para abastecer tu negocio. Perfecto para servir en fiestas, días calurosos o como bebida de acompañamiento en comidas.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "refresco-kola-real-2-5-litros",
    "name": "Refresco Kola Real 2.5 Litros",
    "pack": null,
    "category": "Refresco",
    "price": 430.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "refrescos-red-rock-12-unidades",
    "name": "Refrescos red rock",
    "pack": "12 und",
    "category": "Refresco",
    "price": 220.0,
    "description": "Pack de 12 botellas de refresco de cola con etiquetas rojas y moradas. Cada botella contiene líquido oscuro y trae tapa roja de rosca. Formato práctico para abastecer la casa, oficina o eventos. Ideal para acompañar comidas, reuniones o simplemente disfrutar como bebida refrescante en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "top-top-paquete",
    "name": "Top Top",
    "pack": "paquete",
    "category": "Refresco",
    "price": 190.0,
    "description": "Pack de bebidas refrescantes en tres sabores: naranja (amarillo), manzana verde y frambuesa (rosa). Botellas de plástico con tapas de rosca, ideales para llevar. Cada sabor ofrece un gusto frutal intenso y refrescante. Perfectas para acompañar comidas, pícnics, eventos o para tener en casa. Excelente opción para saciar la sed en cualquier momento del día con sabores variados y accesibles.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg/500px-Glass_bottled_and_shot_necked_Soda_vendor_-_Jammu.jpg"
  },
  {
    "id": "catchup-espalsa-7-lb",
    "name": "Catchup Espalsa",
    "pack": "7 lb",
    "category": "Salsas y aderezos",
    "price": 340.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Ketchup_20160918_181342.jpg/500px-Ketchup_20160918_181342.jpg"
  },
  {
    "id": "catchup-famosa",
    "name": "Catchup famosa",
    "pack": null,
    "category": "Salsas y aderezos",
    "price": 120.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Ketchup_20160918_181342.jpg/500px-Ketchup_20160918_181342.jpg"
  },
  {
    "id": "mayonesa-baldom-12-sobre",
    "name": "Mayonesa baldom",
    "pack": "12 sobre",
    "category": "Salsas y aderezos",
    "price": 120.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Mayonnaise_%281%29.jpg/500px-Mayonnaise_%281%29.jpg"
  },
  {
    "id": "mayonesa-espalsa-8-lb",
    "name": "Mayonesa Espalsa",
    "pack": "8 lb",
    "category": "Salsas y aderezos",
    "price": 435.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Mayonnaise_%281%29.jpg/500px-Mayonnaise_%281%29.jpg"
  },
  {
    "id": "salsa-de-tomate-famosa",
    "name": "Salsa de tomate famosa",
    "pack": null,
    "category": "Salsas y aderezos",
    "price": 170.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Ketchup_20160918_181342.jpg/500px-Ketchup_20160918_181342.jpg"
  },
  {
    "id": "anillitos-12-un",
    "name": "Anillitos",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/075/089/461/1980/front_en.3.400.jpg"
  },
  {
    "id": "barrilete-50-unidades",
    "name": "Barrilete",
    "pack": "50 und",
    "category": "Snacks",
    "price": 160.0,
    "description": "Pack de 50 barriletes individuales listos para disfrutar. Cada unidad contiene caramelo duro con sabor y textura crujiente, ideal para compartir, regalar o tener en casa. El empaque incluye varias unidades en bolsa resellable con diseño colorido. Perfecto para fiestas, eventos, o como golosina para toda la familia en momentos de entretenimiento.",
    "image": "https://images.openfoodfacts.org/images/products/770/299/305/1375/front_en.4.400.jpg"
  },
  {
    "id": "cappy-picante-12-un",
    "name": "Cappy picante",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "cheetos-paquete-12-und",
    "name": "Cheetos",
    "pack": "paquete 12 und",
    "category": "Snacks",
    "price": 100.0,
    "description": "Pack de 12 paquetes de snack de maíz frito crujiente. Presenta tres variedades: bolsas rojas con sabor clásico, bolsas blancas con preparación especial y bolsas azules con otro sabor distintivo. Cada paquete individual es perfecto para llevar en la mochila, bolso o como parte de tu almuerzo. Ideal para disfrutar entre comidas, en reuniones, cine o simplemente cuando tienes antojo de algo crujiente y sabroso.",
    "image": "https://images.openfoodfacts.org/images/products/002/060/004/1012/front_en.3.400.jpg"
  },
  {
    "id": "cheetos-hamburguesa-12-und",
    "name": "Cheetos hamburguesa",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/002/060/004/1012/front_en.3.400.jpg"
  },
  {
    "id": "cheetos-queso-blanco-12-und",
    "name": "Cheetos queso blanco",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/002/060/004/1012/front_en.3.400.jpg"
  },
  {
    "id": "cheetos-rojo-12-und",
    "name": "Cheetos rojo",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/002/060/004/1012/front_en.3.400.jpg"
  },
  {
    "id": "cheetos-verde-12-und",
    "name": "Cheetos verde",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://images.openfoodfacts.org/images/products/002/060/004/1012/front_en.3.400.jpg"
  },
  {
    "id": "chicharron-frito-lays-12-und",
    "name": "Chicharron Frito lays",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/002/840/007/2717/front_en.19.400.jpg"
  },
  {
    "id": "doritos-nacho-12-und",
    "name": "Doritos nacho",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/899/446/279/0338/front_en.3.400.jpg"
  },
  {
    "id": "doritos-pizza-12-und",
    "name": "Doritos Pizza",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/500/032/801/6306/front_en.3.400.jpg"
  },
  {
    "id": "doritos-pm-late-night-12-und",
    "name": "Doritos PM Late Night",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/746/049/680/0837/front_en.3.400.jpg"
  },
  {
    "id": "fandando-12-und",
    "name": "Fandando",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "hojuelita-bbq-12-und",
    "name": "Hojuelita BBQ",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "hojuelita-queso-12-und",
    "name": "Hojuelita queso",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "palichi-und",
    "name": "Palichi",
    "pack": "und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "palitos-de-papa-paquete-12-und",
    "name": "Palitos de papa",
    "pack": "paquete 12 und",
    "category": "Snacks",
    "price": 100.0,
    "description": "Paquete de 12 unidades de palitos de papa con sabor a ketchup. Snack crujiente ideal para acompañar comidas, meriendas o para llevar. Presentación en bolsas individuales de fácil apertura y portabilidad. Producto listo para consumir directo del envase. Perfecto para compartir, para la lonchera de los niños o para disfrutar en cualquier momento del día.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "palitos-de-queso-rico-pack-12-unidades",
    "name": "Palitos de queso rico pack",
    "pack": "12 und",
    "category": "Snacks",
    "price": 90.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "papitas-lays-clasicas-12-und",
    "name": "Papitas Lays clásicas",
    "pack": "12 und",
    "category": "Snacks",
    "price": 200.0,
    "image": "https://images.openfoodfacts.org/images/products/002/840/007/2717/front_en.19.400.jpg"
  },
  {
    "id": "papitas-lays-queso-12-und",
    "name": "Papitas Lays queso",
    "pack": "12 und",
    "category": "Snacks",
    "price": 200.0,
    "image": "https://images.openfoodfacts.org/images/products/002/840/007/2717/front_en.19.400.jpg"
  },
  {
    "id": "pilon-tarro-25-unidades",
    "name": "Pilón tarro",
    "pack": "25 und",
    "category": "Snacks",
    "price": 100.0,
    "description": "Pilones en tarro presentados en paquete de 25 unidades individuales. Cada caramelo tiene forma facetada y colores intensos: rojo, naranja y otros tonos translúcidos. Vienen envueltos en celofán transparente para mantener su frescura. Ideales para repartir en fiestas, eventos, bolsitas de dulces o como detalle. Perfecto para quien busca golosinas surtidas en cantidad, con la practicidad de porciones individuales listas para servir.",
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "platanito-frito-lays-12-un",
    "name": "Platanito frito lays",
    "pack": "12 und",
    "category": "Snacks",
    "price": 200.0,
    "image": "https://images.openfoodfacts.org/images/products/074/875/700/3584/front_en.8.400.jpg"
  },
  {
    "id": "platanito-zambo",
    "name": "Platanito zambo",
    "pack": null,
    "category": "Snacks",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/074/875/700/3584/front_en.8.400.jpg"
  },
  {
    "id": "platanito-zambo-12-und",
    "name": "Platanito zambo",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/074/875/700/3584/front_en.8.400.jpg"
  },
  {
    "id": "platanitos-12-und",
    "name": "Platanitos",
    "pack": "12 und",
    "category": "Snacks",
    "price": 200.0,
    "image": "https://images.openfoodfacts.org/images/products/744/116/393/5717/front_en.3.400.jpg"
  },
  {
    "id": "ruffle-carne-frito-lays-12-und",
    "name": "Ruffle carne frito lays",
    "pack": "12 und",
    "category": "Snacks",
    "price": 200.0,
    "image": "https://images.openfoodfacts.org/images/products/002/840/007/2717/front_en.19.400.jpg"
  },
  {
    "id": "ruffle-queso-frito-lays-12-und",
    "name": "Ruffle queso frito lays",
    "pack": "12 und",
    "category": "Snacks",
    "price": 200.0,
    "image": "https://images.openfoodfacts.org/images/products/002/840/007/2717/front_en.19.400.jpg"
  },
  {
    "id": "taco-amarillo-3-queso-12-und",
    "name": "Taco amarillo 3 queso",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "taco-azul-tornitos-12-und",
    "name": "Taco azul tornitos",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "taco-picante-12-und",
    "name": "Taco picante",
    "pack": "12 und",
    "category": "Snacks",
    "price": 100.0,
    "image": "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Potato_Chips.jpg/500px-Potato_Chips.jpg"
  },
  {
    "id": "taquerito-12-und",
    "name": "Taquerito",
    "pack": "12 und",
    "category": "Snacks",
    "price": 195.0,
    "image": "https://images.openfoodfacts.org/images/products/075/089/461/3595/front_gl.4.400.jpg"
  },
  {
    "id": "zambo-ceviches-12-und",
    "name": "Zambo ceviches",
    "pack": "12 und",
    "category": "Snacks",
    "price": 150.0,
    "image": "https://images.openfoodfacts.org/images/products/075/089/461/0549/front_en.3.400.jpg"
  }
];
