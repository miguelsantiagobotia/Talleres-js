// Datos
    const base = 10;
    const altura = 5;
    const radio = 4;
    const lado = 3;

    // a) Área del triángulo
    const areaTriangulo = (base * altura) / 2;

    // b) Área del círculo
    const areaCirculo = Math.PI * (radio ** 2);

    // c) Volumen del cubo
    const volumenCubo = lado ** 3;

    // Mostrar resultados en consola
    console.log("Área del triángulo: " + areaTriangulo.toFixed(2));
    console.log("Área del círculo: " + areaCirculo.toFixed(2));
    console.log("Volumen del cubo: " + volumenCubo.toFixed(2));