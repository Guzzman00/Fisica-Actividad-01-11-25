// Espera a que toda la página (HTML) se cargue
window.onload = function() {

    // --- SECCIÓN 1: PARTES DEL ESPEJO CÓNCAVO ---
    const partsCanvas = document.getElementById('concavoPartsCanvas');
    if (partsCanvas) {
        const partsCtx = partsCanvas.getContext('2d');
        const p_axis = partsCanvas.height / 2;
        const v_x = partsCanvas.width * 0.75;
        const f_len = -150; // Negativo para cóncavo
        const c_rad = f_len * 2;

        drawPrincipalAxis(partsCtx, partsCanvas, p_axis);
        drawConcaveMirror(partsCtx, v_x, p_axis);
        drawPoint(partsCtx, 'F (Foco)', v_x + f_len, p_axis, 'blue');
        drawPoint(partsCtx, 'C (Centro)', v_x + c_rad, p_axis, 'red');
        drawPoint(partsCtx, 'V (Vértice)', v_x, p_axis, 'black');
    }

    // --- SECCIÓN 1.2: RAYO CÓNCAVO 1 (PARALELO -> FOCO) ---
    const ray1Canvas = document.getElementById('concavoRay1Canvas');
    if (ray1Canvas) {
        const ray1Ctx = ray1Canvas.getContext('2d');
        const p_axis = ray1Canvas.height / 2;
        const v_x = ray1Canvas.width * 0.75;
        const f_len = -150;
        const obj_pos = -350;
        const obj_h = 80;

        drawPrincipalAxis(ray1Ctx, ray1Canvas, p_axis);
        drawConcaveMirror(ray1Ctx, v_x, p_axis);
        drawPoint(ray1Ctx, 'F', v_x + f_len, p_axis, 'blue');
        drawArrow(ray1Ctx, v_x + obj_pos, p_axis, v_x + obj_pos, p_axis - obj_h, 'green');

        const objX = v_x + obj_pos;
        const objY = p_axis - obj_h;
        const focusX = v_x + f_len;

        drawArrow(ray1Ctx, objX, objY, v_x, objY, 'red'); // Incidente
        let m = (p_axis - objY) / (focusX - v_x);
        let y_at_edge = m * (0 - v_x) + objY;
        drawArrow(ray1Ctx, v_x, objY, 0, y_at_edge, 'red'); // Reflejado
    }

    // --- SECCIÓN 1.3: RAYO CÓNCAVO 2 (FOCO -> PARALELO) ---
    const ray2Canvas = document.getElementById('concavoRay2Canvas');
    if (ray2Canvas) {
        const ray2Ctx = ray2Canvas.getContext('2d');
        const p_axis = ray2Canvas.height / 2;
        const v_x = ray2Canvas.width * 0.75;
        const f_len = -150;
        const obj_pos = -350;
        const obj_h = 80;

        drawPrincipalAxis(ray2Ctx, ray2Canvas, p_axis);
        drawConcaveMirror(ray2Ctx, v_x, p_axis);
        drawPoint(ray2Ctx, 'F', v_x + f_len, p_axis, 'blue');
        drawArrow(ray2Ctx, v_x + obj_pos, p_axis, v_x + obj_pos, p_axis - obj_h, 'green');

        const objX = v_x + obj_pos;
        const objY = p_axis - obj_h;
        const focusX = v_x + f_len;

        let m_inc = (objY - p_axis) / (objX - focusX);
        let y_at_mirror = m_inc * (v_x - objX) + objY;
        drawArrow(ray2Ctx, objX, objY, v_x, y_at_mirror, 'blue'); // Incidente
        drawArrow(ray2Ctx, v_x, y_at_mirror, 0, y_at_mirror, 'blue'); // Reflejado
    }

    // --- SECCIÓN 1.4: RAYO CÓNCAVO 3 (VÉRTICE) ---
    const ray3Canvas = document.getElementById('concavoRay3Canvas');
    if (ray3Canvas) {
        const ray3Ctx = ray3Canvas.getContext('2d');
        const p_axis = ray3Canvas.height / 2;
        const v_x = ray3Canvas.width * 0.75;
        const obj_pos = -350;
        const obj_h = 80;

        drawPrincipalAxis(ray3Ctx, ray3Canvas, p_axis);
        drawConcaveMirror(ray3Ctx, v_x, p_axis);
        drawPoint(ray3Ctx, 'V', v_x, p_axis, 'black');
        drawArrow(ray3Ctx, v_x + obj_pos, p_axis, v_x + obj_pos, p_axis - obj_h, 'green');

        const objX = v_x + obj_pos;
        const objY = p_axis - obj_h;

        drawArrow(ray3Ctx, objX, objY, v_x, p_axis, 'purple'); // Incidente
        let y_reflected_target = p_axis + obj_h;
        let x_reflected_target = v_x + (v_x - objX);
        let m = (y_reflected_target - p_axis) / (x_reflected_target - v_x);
        let y_at_edge = m * (0 - v_x) + p_axis;
        drawArrow(ray3Ctx, v_x, p_axis, 0, y_at_edge, 'purple'); // Reflejado
    }

    // --- SECCIÓN 1.5: SIMULACIÓN CÓNCAVA ---
    const simCanvas = document.getElementById('concavoSimCanvas');
    const objPosSlider = document.getElementById('objectPosition');
    const objHeightSlider = document.getElementById('objectHeight');
    const focalLenSlider = document.getElementById('focalLength');
    const objPosLabel = document.getElementById('objectPosLabel');
    const objHeightLabel = document.getElementById('objectHeightLabel');
    const focalLenLabel = document.getElementById('focalLengthLabel');

    if (simCanvas) {
        const simCtx = simCanvas.getContext('2d');
        const principalAxis = simCanvas.height / 2;
        const vertexX = simCanvas.width * 0.75;

        function drawSimulation() {
            let objectPosition = parseFloat(objPosSlider.value);
            let objectHeight = parseFloat(objHeightSlider.value);
            let focalLength = parseFloat(focalLenSlider.value);

            simCtx.clearRect(0, 0, simCanvas.width, simCanvas.height);
            drawPrincipalAxis(simCtx, simCanvas, principalAxis);
            drawConcaveMirror(simCtx, vertexX, principalAxis);
            drawPoint(simCtx, 'F', vertexX + focalLength, principalAxis, 'blue');
            drawPoint(simCtx, 'C', vertexX + 2 * focalLength, principalAxis, 'red');

            // Ecuación de Espejos (la que tenías)
            let imagePosition = 1 / (1 / focalLength - 1 / objectPosition);
            let magnification = -imagePosition / objectPosition;
            let imageHeight = magnification * objectHeight;

            let objX = vertexX + objectPosition;
            drawArrow(simCtx, objX, principalAxis, objX, principalAxis - objectHeight, 'green');
            drawAllRays(simCtx, objX, principalAxis - objectHeight, vertexX + imagePosition, principalAxis - imageHeight, vertexX, principalAxis, focalLength);
            let isVirtual = (imagePosition > 0);
            let color = isVirtual ? '#E67E22' : 'orange';
            drawArrow(simCtx, vertexX + imagePosition, principalAxis, vertexX + imagePosition, principalAxis - imageHeight, color, isVirtual);

            objPosLabel.textContent = `${objectPosition} px`;
            objHeightLabel.textContent = `${objectHeight} px`;
            focalLenLabel.textContent = `${focalLength} px`;
        }
        objPosSlider.addEventListener('input', drawSimulation);
        objHeightSlider.addEventListener('input', drawSimulation);
        focalLenSlider.addEventListener('input', drawSimulation);
        drawSimulation();
    }


    // ===========================================
    // --- COMIENZA SECCIÓN 2: ESPEJO CONVEXO ---
    // ===========================================
    const convexoPartsCanvas = document.getElementById('convexoPartsCanvas');
    if (convexoPartsCanvas) {
        const partsCtx = convexoPartsCanvas.getContext('2d');
        const p_axis = convexoPartsCanvas.height / 2;
        const v_x = convexoPartsCanvas.width * 0.5;
        const f_len = 150; // Positivo para convexo
        const c_rad = f_len * 2;

        drawPrincipalAxis(partsCtx, convexoPartsCanvas, p_axis);
        drawConvexMirror(partsCtx, v_x, p_axis);
        drawPoint(partsCtx, 'F (Foco Virtual)', v_x + f_len, p_axis, 'blue');
        drawPoint(partsCtx, 'C (Centro Virtual)', v_x + c_rad, p_axis, 'red');
        drawPoint(partsCtx, 'V (Vértice)', v_x, p_axis, 'black');
    }

    // --- SECCIÓN 2.2: RAYO CONVEXO 1 (PARALELO -> FOCO) ---
    const convexoRay1Canvas = document.getElementById('convexoRay1Canvas');
    if (convexoRay1Canvas) {
        const ray1Ctx = convexoRay1Canvas.getContext('2d');
        const p_axis = convexoRay1Canvas.height / 2;
        const v_x = convexoRay1Canvas.width * 0.5;
        const f_len = 150; // Positivo
        const obj_pos = -200;
        const obj_h = 100;

        drawPrincipalAxis(ray1Ctx, convexoRay1Canvas, p_axis);
        drawConvexMirror(ray1Ctx, v_x, p_axis);
        drawPoint(ray1Ctx, 'F', v_x + f_len, p_axis, 'blue');
        drawArrow(ray1Ctx, v_x + obj_pos, p_axis, v_x + obj_pos, p_axis - obj_h, 'green');

        const objX = v_x + obj_pos;
        const objY = p_axis - obj_h;
        const focusX = v_x + f_len;

        const y_at_mirror_convex_ray1 = objY;

        drawArrow(ray1Ctx, objX, objY, v_x, y_at_mirror_convex_ray1, 'red');
        drawArrow(ray1Ctx, v_x, y_at_mirror_convex_ray1, focusX, p_axis, 'red', true);
        let m = (p_axis - y_at_mirror_convex_ray1) / (focusX - v_x);
        let y_at_edge = m * (0 - v_x) + y_at_mirror_convex_ray1;
        drawArrow(ray1Ctx, v_x, y_at_mirror_convex_ray1, 0, y_at_edge, 'red');
    }

    // --- SECCIÓN 2.3: RAYO CONVEXO 2 (FOCO -> PARALELO) ---
    const convexoRay2Canvas = document.getElementById('convexoRay2Canvas');
    if (convexoRay2Canvas) {
        const ray2Ctx = convexoRay2Canvas.getContext('2d');
        const p_axis = convexoRay2Canvas.height / 2;
        const v_x = convexoRay2Canvas.width * 0.5;
        const f_len = 150; // Positivo
        const obj_pos = -200;
        const obj_h = 100;

        drawPrincipalAxis(ray2Ctx, convexoRay2Canvas, p_axis);
        drawConvexMirror(ray2Ctx, v_x, p_axis);
        drawPoint(ray2Ctx, 'F', v_x + f_len, p_axis, 'blue');
        drawArrow(ray2Ctx, v_x + obj_pos, p_axis, v_x + obj_pos, p_axis - obj_h, 'green');

        const objX = v_x + obj_pos;
        const objY = p_axis - obj_h;
        const focusX = v_x + f_len;

        let m_inc = (objY - p_axis) / (objX - focusX);
        let y_at_mirror = m_inc * (v_x - objX) + objY;
        drawArrow(ray2Ctx, objX, objY, v_x, y_at_mirror, 'blue');
        drawArrow(ray2Ctx, v_x, y_at_mirror, focusX, p_axis, 'blue', true);
        drawArrow(ray2Ctx, v_x, y_at_mirror, 0, y_at_mirror, 'blue');
    }

    // --- SECCIÓN 2.4: RAYO CONVEXO 3 (VÉRTICE) ---
    const convexoRay3Canvas = document.getElementById('convexoRay3Canvas');
    if (convexoRay3Canvas) {
        const ray3Ctx = convexoRay3Canvas.getContext('2d');
        const p_axis = convexoRay3Canvas.height / 2;
        const v_x = convexoRay3Canvas.width * 0.5;
        const obj_pos = -200;
        const obj_h = 100;

        drawPrincipalAxis(ray3Ctx, convexoRay3Canvas, p_axis);
        drawConvexMirror(ray3Ctx, v_x, p_axis);
        drawPoint(ray3Ctx, 'V', v_x, p_axis, 'black');
        drawArrow(ray3Ctx, v_x + obj_pos, p_axis, v_x + obj_pos, p_axis - obj_h, 'green');

        const objX = v_x + obj_pos;
        const objY = p_axis - obj_h;

        drawArrow(ray3Ctx, objX, objY, v_x, p_axis, 'purple');
        let y_reflected_target = p_axis + (p_axis - objY);
        let x_reflected_target = v_x + (v_x - objX);
        let m = (y_reflected_target - p_axis) / (x_reflected_target - v_x);
        let y_at_edge = m * (0 - v_x) + p_axis;
        drawArrow(ray3Ctx, v_x, p_axis, 0, y_at_edge, 'purple');
        let y_at_edge_virt = m * (convexoRay3Canvas.width - v_x) + p_axis;
        drawArrow(ray3Ctx, v_x, p_axis, convexoRay3Canvas.width, y_at_edge_virt, 'purple', true);
    }

    // --- SECCIÓN 2.5: SIMULACIÓN CONVEXA ---
    const convexSimCanvas = document.getElementById('convexoSimCanvas');
    const convexObjPosSlider = document.getElementById('convexObjectPosition');
    const convexObjHeightSlider = document.getElementById('convexObjectHeight');
    const convexFocalLenSlider = document.getElementById('convexFocalLength');
    const convexObjPosLabel = document.getElementById('convexObjectPosLabel');
    const convexObjHeightLabel = document.getElementById('convexObjectHeightLabel');
    const convexFocalLenLabel = document.getElementById('convexFocalLengthLabel');

    if (convexSimCanvas) {
        const simCtx = convexSimCanvas.getContext('2d');
        const principalAxis = convexSimCanvas.height / 2;
        const vertexX = convexSimCanvas.width * 0.5;

        function drawConvexSimulation() {
            let objectPosition = parseFloat(convexObjPosSlider.value);
            let objectHeight = parseFloat(convexObjHeightSlider.value);
            let focalLength = parseFloat(convexFocalLenSlider.value);

            simCtx.clearRect(0, 0, convexSimCanvas.width, convexSimCanvas.height);
            drawPrincipalAxis(simCtx, convexSimCanvas, principalAxis);
            drawConvexMirror(simCtx, vertexX, principalAxis);
            drawPoint(simCtx, 'F', vertexX + focalLength, principalAxis, 'blue');
            drawPoint(simCtx, 'C', vertexX + 2 * focalLength, principalAxis, 'red');

            // Ecuación de Espejos (la que tenías)
            let imagePosition = 1 / (1 / focalLength - 1 / objectPosition);
            let magnification = -imagePosition / objectPosition;
            let imageHeight = magnification * objectHeight;

            let objX = vertexX + objectPosition;
            drawArrow(simCtx, objX, principalAxis, objX, principalAxis - objectHeight, 'green');
            drawAllConvexRays(simCtx, objX, principalAxis - objectHeight, vertexX + imagePosition, principalAxis - imageHeight, vertexX, principalAxis, focalLength);
            drawArrow(simCtx, vertexX + imagePosition, principalAxis, vertexX + imagePosition, principalAxis - imageHeight, 'orange', true);

            convexObjPosLabel.textContent = `${objectPosition} px`;
            convexObjHeightLabel.textContent = `${objectHeight} px`;
            convexFocalLenLabel.textContent = `${focalLength} px`;
        }

        convexObjPosSlider.addEventListener('input', drawConvexSimulation);
        convexObjHeightSlider.addEventListener('input', drawConvexSimulation);
        convexFocalLenSlider.addEventListener('input', drawConvexSimulation);
        drawConvexSimulation();
    }


    // ===================================================
    // --- COMIENZA SECCIÓN 3: LENTE BICONVEXA (NUEVA) ---
    // ===================================================

    // --- SECCIÓN 3.1: PARTES LENTE BICONVEXA ---
    const biconvexoPartsCanvas = document.getElementById('biconvexoPartsCanvas');
    if (biconvexoPartsCanvas) {
        const partsCtx = biconvexoPartsCanvas.getContext('2d');
        const p_axis = biconvexoPartsCanvas.height / 2;
        const c_x = biconvexoPartsCanvas.width / 2; // Centro de la lente
        const f_len = 150; // Positivo para convergente

        drawPrincipalAxis(partsCtx, biconvexoPartsCanvas, p_axis);
        drawBiconvexLens(partsCtx, c_x, p_axis, biconvexoPartsCanvas.height * 0.9);
        drawPoint(partsCtx, "F (Foco Objeto)", c_x - f_len, p_axis, 'blue');
        drawPoint(partsCtx, "F' (Foco Imagen)", c_x + f_len, p_axis, 'red');
        drawPoint(partsCtx, 'O (Centro Óptico)', c_x, p_axis, 'black');
    }

    // --- SECCIÓN 3.2: RAYO BICONVEXO 1 (PARALELO -> FOCO) ---
    const biconvexoRay1Canvas = document.getElementById('biconvexoRay1Canvas');
    if (biconvexoRay1Canvas) {
        const ray1Ctx = biconvexoRay1Canvas.getContext('2d');
        const p_axis = biconvexoRay1Canvas.height / 2;
        const c_x = biconvexoRay1Canvas.width / 2;
        const f_len = 150;
        const obj_pos = -250;
        const obj_h = 80;

        drawPrincipalAxis(ray1Ctx, biconvexoRay1Canvas, p_axis);
        drawBiconvexLens(ray1Ctx, c_x, p_axis, biconvexoRay1Canvas.height * 0.9);
        drawPoint(ray1Ctx, "F'", c_x + f_len, p_axis, 'red');
        drawArrow(ray1Ctx, c_x + obj_pos, p_axis, c_x + obj_pos, p_axis - obj_h, 'green');

        const objX = c_x + obj_pos;
        const objY = p_axis - obj_h;
        const focusX_far = c_x + f_len;

        drawArrow(ray1Ctx, objX, objY, c_x, objY, 'red'); // Incidente
        drawArrow(ray1Ctx, c_x, objY, focusX_far, p_axis, 'red'); // Refractado
        drawRayLine(ray1Ctx, c_x, objY, focusX_far, p_axis, 'red', false, biconvexoRay1Canvas.width); // Extensión
    }

    // --- SECCIÓN 3.3: RAYO BICONVEXO 2 (FOCO -> PARALELO) ---
    const biconvexoRay2Canvas = document.getElementById('biconvexoRay2Canvas');
    if (biconvexoRay2Canvas) {
        const ray2Ctx = biconvexoRay2Canvas.getContext('2d');
        const p_axis = biconvexoRay2Canvas.height / 2;
        const c_x = biconvexoRay2Canvas.width / 2;
        const f_len = 150;
        const obj_pos = -250;
        const obj_h = 80;

        drawPrincipalAxis(ray2Ctx, biconvexoRay2Canvas, p_axis);
        drawBiconvexLens(ray2Ctx, c_x, p_axis, biconvexoRay2Canvas.height * 0.9);
        drawPoint(ray2Ctx, "F", c_x - f_len, p_axis, 'blue');
        drawArrow(ray2Ctx, c_x + obj_pos, p_axis, c_x + obj_pos, p_axis - obj_h, 'green');

        const objX = c_x + obj_pos;
        const objY = p_axis - obj_h;
        const focusX_near = c_x - f_len;

        let m = (objY - p_axis) / (objX - focusX_near);
        let y_at_lens = m * (c_x - objX) + objY;

        drawArrow(ray2Ctx, objX, objY, c_x, y_at_lens, 'blue'); // Incidente
        drawArrow(ray2Ctx, c_x, y_at_lens, biconvexoRay2Canvas.width, y_at_lens, 'blue'); // Refractado
    }

    // --- SECCIÓN 3.4: RAYO BICONVEXO 3 (CENTRO) ---
    const biconvexoRay3Canvas = document.getElementById('biconvexoRay3Canvas');
    if (biconvexoRay3Canvas) {
        const ray3Ctx = biconvexoRay3Canvas.getContext('2d');
        const p_axis = biconvexoRay3Canvas.height / 2;
        const c_x = biconvexoRay3Canvas.width / 2;
        const obj_pos = -250;
        const obj_h = 80;

        drawPrincipalAxis(ray3Ctx, biconvexoRay3Canvas, p_axis);
        drawBiconvexLens(ray3Ctx, c_x, p_axis, biconvexoRay3Canvas.height * 0.9);
        drawPoint(ray3Ctx, 'O', c_x, p_axis, 'black');
        drawArrow(ray3Ctx, c_x + obj_pos, p_axis, c_x + obj_pos, p_axis - obj_h, 'green');

        const objX = c_x + obj_pos;
        const objY = p_axis - obj_h;

        drawArrow(ray3Ctx, objX, objY, c_x, p_axis, 'purple'); // Incidente
        drawRayLine(ray3Ctx, objX, objY, c_x, p_axis, 'purple', false, biconvexoRay3Canvas.width); // Extensión
    }

    // --- SECCIÓN 3.5: SIMULACIÓN BICONVEXA ---
    const biconvexSimCanvas = document.getElementById('biconvexoSimCanvas');
    const biconvexObjPosSlider = document.getElementById('biconvexObjectPosition');
    const biconvexObjHeightSlider = document.getElementById('biconvexObjectHeight');
    const biconvexFocalLenSlider = document.getElementById('biconvexFocalLength');
    const biconvexObjPosLabel = document.getElementById('biconvexObjectPosLabel');
    const biconvexObjHeightLabel = document.getElementById('biconvexObjectHeightLabel');
    const biconvexFocalLenLabel = document.getElementById('biconvexFocalLengthLabel');

    if (biconvexSimCanvas) {
        const simCtx = biconvexSimCanvas.getContext('2d');
        const principalAxis = biconvexSimCanvas.height / 2;
        const centerX = biconvexSimCanvas.width / 2; // Centro de la lente

        function drawBiconvexSimulation() {
            let objectPosition = parseFloat(biconvexObjPosSlider.value);
            let objectHeight = parseFloat(biconvexObjHeightSlider.value);
            let focalLength = parseFloat(biconvexFocalLenSlider.value); // Positivo

            simCtx.clearRect(0, 0, biconvexSimCanvas.width, biconvexSimCanvas.height);
            drawPrincipalAxis(simCtx, biconvexSimCanvas, principalAxis);
            drawBiconvexLens(simCtx, centerX, principalAxis, biconvexSimCanvas.height * 0.95);
            drawPoint(simCtx, 'F', centerX - focalLength, principalAxis, 'blue');
            drawPoint(simCtx, "F'", centerX + focalLength, principalAxis, 'red');

            // --- ECUACIÓN DE LENTES DELGADAS ---
            let imagePosition = 1 / (1 / focalLength + 1 / objectPosition);
            // Corrección de magnificación (quitamos el -)
            let magnification = imagePosition / objectPosition;
            let imageHeight = magnification * objectHeight;

            let objX = centerX + objectPosition;
            let imgX = centerX + imagePosition;
            let imgY = principalAxis - imageHeight;

            drawArrow(simCtx, objX, principalAxis, objX, principalAxis - objectHeight, 'green');
            drawAllBiconvexRays(simCtx, objX, principalAxis - objectHeight, imgX, imgY, centerX, principalAxis, focalLength);

            let isVirtual = (imagePosition < 0);
            drawArrow(simCtx, imgX, principalAxis, imgX, imgY, 'orange', isVirtual);

            biconvexObjPosLabel.textContent = `${objectPosition} px`;
            biconvexObjHeightLabel.textContent = `${objectHeight} px`;
            biconvexFocalLenLabel.textContent = `${focalLength} px`;
        }

        biconvexObjPosSlider.addEventListener('input', drawBiconvexSimulation);
        biconvexObjHeightSlider.addEventListener('input', drawBiconvexSimulation);
        biconvexFocalLenSlider.addEventListener('input', drawBiconvexSimulation);
        drawBiconvexSimulation();
    }


    // ===================================================
    // --- COMIENZA SECCIÓN 4: LENTE BICÓNCAVA (NUEVA) ---
    // ===================================================

    // --- SECCIÓN 4.1: PARTES LENTE BICÓNCAVA ---
    const biconcavoPartsCanvas = document.getElementById('biconcavoPartsCanvas');
    if (biconcavoPartsCanvas) {
        const partsCtx = biconcavoPartsCanvas.getContext('2d');
        const p_axis = biconcavoPartsCanvas.height / 2;
        const c_x = biconcavoPartsCanvas.width / 2;
        const f_len = -150; // Negativo para divergente

        drawPrincipalAxis(partsCtx, biconcavoPartsCanvas, p_axis);
        drawBiconcaveLens(partsCtx, c_x, p_axis, biconcavoPartsCanvas.height * 0.9);
        drawPoint(partsCtx, "F (Foco Obj. Virtual)", c_x + f_len, p_axis, 'blue');
        drawPoint(partsCtx, "F' (Foco Img. Virtual)", c_x - f_len, p_axis, 'red'); // Invertido para lentes divergentes
        drawPoint(partsCtx, 'O (Centro Óptico)', c_x, p_axis, 'black');
    }

    // --- SECCIÓN 4.2: RAYO BICÓNCAVO 1 (PARALELO -> FOCO) ---
    const biconcavoRay1Canvas = document.getElementById('biconcavoRay1Canvas');
    if (biconcavoRay1Canvas) {
        const ray1Ctx = biconcavoRay1Canvas.getContext('2d');
        const p_axis = biconcavoRay1Canvas.height / 2;
        const c_x = biconcavoRay1Canvas.width / 2;
        const f_len = -150;
        const obj_pos = -250;
        const obj_h = 80;

        const focusX_near = c_x + f_len; // f_len es negativo

        drawPrincipalAxis(ray1Ctx, biconcavoRay1Canvas, p_axis);
        drawBiconcaveLens(ray1Ctx, c_x, p_axis, biconcavoRay1Canvas.height * 0.9);
        drawPoint(ray1Ctx, "F'", focusX_near, p_axis, 'red');
        drawArrow(ray1Ctx, c_x + obj_pos, p_axis, c_x + obj_pos, p_axis - obj_h, 'green');

        const objX = c_x + obj_pos;
        const objY = p_axis - obj_h;

        drawArrow(ray1Ctx, objX, objY, c_x, objY, 'red'); // Incidente
        drawArrow(ray1Ctx, c_x, objY, focusX_near, p_axis, 'red', true); // Virtual
        drawRayLine(ray1Ctx, c_x, objY, focusX_near, p_axis, 'red', false, 0); // Refractado
    }

    // --- SECCIÓN 4.3: RAYO BICÓNCAVO 2 (FOCO -> PARALELO) ---
    const biconcavoRay2Canvas = document.getElementById('biconcavoRay2Canvas');
    if (biconcavoRay2Canvas) {
        const ray2Ctx = biconcavoRay2Canvas.getContext('2d');
        const p_axis = biconcavoRay2Canvas.height / 2;
        const c_x = biconcavoRay2Canvas.width / 2;
        const f_len = -150;
        const obj_pos = -250;
        const obj_h = 80;

        const focusX_far = c_x - f_len; // f_len es negativo, así que esto es a la derecha

        drawPrincipalAxis(ray2Ctx, biconcavoRay2Canvas, p_axis);
        drawBiconcaveLens(ray2Ctx, c_x, p_axis, biconcavoRay2Canvas.height * 0.9);
        drawPoint(ray2Ctx, "F", focusX_far, p_axis, 'blue');
        drawArrow(ray2Ctx, c_x + obj_pos, p_axis, c_x + obj_pos, p_axis - obj_h, 'green');

        const objX = c_x + obj_pos;
        const objY = p_axis - obj_h;

        let m = (objY - p_axis) / (objX - focusX_far);
        let y_at_lens = m * (c_x - objX) + objY;

        drawArrow(ray2Ctx, objX, objY, c_x, y_at_lens, 'blue'); // Incidente
        drawArrow(ray2Ctx, c_x, y_at_lens, focusX_far, p_axis, 'blue', true); // Virtual
        drawArrow(ray2Ctx, c_x, y_at_lens, biconcavoRay2Canvas.width, y_at_lens, 'blue'); // Refractado
    }

    // --- SECCIÓN 4.4: RAYO BICÓNCAVO 3 (CENTRO) ---
    const biconcavoRay3Canvas = document.getElementById('biconcavoRay3Canvas');
    if (biconcavoRay3Canvas) {
        const ray3Ctx = biconcavoRay3Canvas.getContext('2d');
        const p_axis = biconcavoRay3Canvas.height / 2;
        const c_x = biconcavoRay3Canvas.width / 2;
        const obj_pos = -250;
        const obj_h = 80;

        drawPrincipalAxis(ray3Ctx, biconcavoRay3Canvas, p_axis);
        drawBiconcaveLens(ray3Ctx, c_x, p_axis, biconcavoRay3Canvas.height * 0.9);
        drawPoint(ray3Ctx, 'O', c_x, p_axis, 'black');
        drawArrow(ray3Ctx, c_x + obj_pos, p_axis, c_x + obj_pos, p_axis - obj_h, 'green');

        const objX = c_x + obj_pos;
        const objY = p_axis - obj_h;

        drawArrow(ray3Ctx, objX, objY, c_x, p_axis, 'purple'); // Incidente
        drawRayLine(ray3Ctx, objX, objY, c_x, p_axis, 'purple', false, biconcavoRay3Canvas.width); // Extensión
        drawRayLine(ray3Ctx, objX, objY, c_x, p_axis, 'purple', true, 0); // Extensión virtual hacia atrás
    }

    // --- SECCIÓN 4.5: SIMULACIÓN BICÓNCAVA ---
    const biconcavoSimCanvas = document.getElementById('biconcavoSimCanvas');
    const biconcavoObjPosSlider = document.getElementById('biconcavoObjectPosition');
    const biconcavoObjHeightSlider = document.getElementById('biconcavoObjectHeight');
    const biconcavoFocalLenSlider = document.getElementById('biconcavoFocalLength');
    const biconcavoObjPosLabel = document.getElementById('biconcavoObjectPosLabel');
    const biconcavoObjHeightLabel = document.getElementById('biconcavoObjectHeightLabel');
    const biconcavoFocalLenLabel = document.getElementById('biconcavoFocalLengthLabel');

    if (biconcavoSimCanvas) {
        const simCtx = biconcavoSimCanvas.getContext('2d');
        const principalAxis = biconcavoSimCanvas.height / 2;
        const centerX = biconcavoSimCanvas.width / 2;

        function drawBiconcavoSimulation() {
            let objectPosition = parseFloat(biconcavoObjPosSlider.value);
            let objectHeight = parseFloat(biconcavoObjHeightSlider.value);
            let focalLength = parseFloat(biconcavoFocalLenSlider.value); // Negativo

            simCtx.clearRect(0, 0, biconcavoSimCanvas.width, biconcavoSimCanvas.height);
            drawPrincipalAxis(simCtx, biconcavoSimCanvas, principalAxis);
            drawBiconcaveLens(simCtx, centerX, principalAxis, biconcavoSimCanvas.height * 0.95);
            drawPoint(simCtx, "F'", centerX + focalLength, principalAxis, 'red'); // f es negativo
            drawPoint(simCtx, 'F', centerX - focalLength, principalAxis, 'blue'); // f es negativo

            // --- ECUACIÓN DE LENTES DELGADAS (misma que biconvexa) ---
            let imagePosition = 1 / (1 / focalLength + 1 / objectPosition);
            // Corrección de magnificación (quitamos el -)
            let magnification = imagePosition / objectPosition;
            let imageHeight = magnification * objectHeight;

            let objX = centerX + objectPosition;
            let imgX = centerX + imagePosition;
            let imgY = principalAxis - imageHeight;

            drawArrow(simCtx, objX, principalAxis, objX, principalAxis - objectHeight, 'green');
            drawAllBiconcaveRays(simCtx, objX, principalAxis - objectHeight, imgX, imgY, centerX, principalAxis, focalLength);

            // La imagen SIEMPRE es virtual (imagePosition < 0)
            drawArrow(simCtx, imgX, principalAxis, imgX, imgY, 'orange', true);

            biconcavoObjPosLabel.textContent = `${objectPosition} px`;
            biconcavoObjHeightLabel.textContent = `${objectHeight} px`;
            biconcavoFocalLenLabel.textContent = `${focalLength} px`;
        }

        biconcavoObjPosSlider.addEventListener('input', drawBiconcavoSimulation);
        biconcavoObjHeightSlider.addEventListener('input', drawBiconcavoSimulation);
        biconcavoFocalLenSlider.addEventListener('input', drawBiconcavoSimulation);
        drawBiconcavoSimulation();
    }

};

// ===============================================
// --- FUNCIONES AUXILIARES DE DIBUJO (COMUNES) ---
// ===============================================

function drawPrincipalAxis(ctx, canvas, axisY) {
    ctx.beginPath();
    ctx.moveTo(0, axisY);
    ctx.lineTo(canvas.width, axisY);
    ctx.strokeStyle = '#650';
    ctx.lineWidth = 2;
    ctx.stroke();
}

function drawConcaveMirror(ctx, vertexX, axisY) {
    const mirrorRadius = 300;
    const mirrorCenterX = vertexX + mirrorRadius;

    ctx.beginPath();
    ctx.arc(mirrorCenterX, axisY, mirrorRadius, Math.PI * 0.85, Math.PI * 1.15);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 3;
    ctx.stroke();
}

function drawConvexMirror(ctx, vertexX, axisY) {
    const mirrorRadius = 300;
    const mirrorCenterX = vertexX - mirrorRadius;

    ctx.beginPath();
    ctx.arc(mirrorCenterX, axisY, mirrorRadius, Math.PI * 1.85, Math.PI * 0.15);
    ctx.strokeStyle = 'black';
    ctx.lineWidth = 3;
    ctx.stroke();
}

// --- ¡NUEVAS FUNCIONES PARA LENTES! ---

function drawBiconvexLens(ctx, centerX, axisY, height) {
    const lensHeight = height;
    const lensWidth = 40;
    const r = (lensHeight * lensHeight / 4 + lensWidth * lensWidth) / (2 * lensWidth);

    // Curva derecha
    ctx.beginPath();
    ctx.arc(centerX - r + lensWidth, axisY, r, -Math.asin(lensHeight / (2 * r)), Math.asin(lensHeight / (2 * r)));
    ctx.strokeStyle = 'black'; // <-- ¡CAMBIO AQUÍ!
    ctx.lineWidth = 3;
    ctx.stroke();

    // Curva izquierda
    ctx.beginPath();
    ctx.arc(centerX + r - lensWidth, axisY, r, Math.PI - Math.asin(lensHeight / (2 * r)), Math.PI + Math.asin(lensHeight / (2 * r)));
    ctx.strokeStyle = 'black'; // <-- ¡CAMBIO AQUÍ!
    ctx.lineWidth = 3;
    ctx.stroke();

    // Línea central (para simplificar el trazado de rayos)
    ctx.beginPath();
    ctx.moveTo(centerX, axisY - lensHeight / 2);
    ctx.lineTo(centerX, axisY + lensHeight / 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; // <-- CAMBIO AQUÍ (para que coincida)
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.stroke();
    ctx.setLineDash([]);
}

function drawBiconcaveLens(ctx, centerX, axisY, height) {
    const lensHeight = height;
    const lensWidth = 40;
    const r = (lensHeight * lensHeight / 4 + lensWidth * lensWidth) / (2 * lensWidth);

    // Curva derecha
    ctx.beginPath();
    ctx.arc(centerX + r, axisY, r, Math.PI - Math.asin(lensHeight / (2 * r)), Math.PI + Math.asin(lensHeight / (2 * r)));
    ctx.strokeStyle = 'black'; // <-- ¡CAMBIO AQUÍ!
    ctx.lineWidth = 3;
    ctx.stroke();

    // Curva izquierda
    ctx.beginPath();
    ctx.arc(centerX - r, axisY, r, -Math.asin(lensHeight / (2 * r)), Math.asin(lensHeight / (2 * r)));
    ctx.strokeStyle = 'black'; // <-- ¡CAMBIO AQUÍ!
    ctx.lineWidth = 3;
    ctx.stroke();

    // Línea central
    ctx.beginPath();
    ctx.moveTo(centerX, axisY - lensHeight / 2);
    ctx.lineTo(centerX, axisY + lensHeight / 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.3)'; // <-- CAMBIO AQUÍ (para que coincida)
    ctx.lineWidth = 1;
    ctx.setLineDash([2, 2]);
    ctx.stroke();
    ctx.setLineDash([]);
}
// --- FIN NUEVAS FUNCIONES ---

function drawPoint(ctx, label, x, y, color) {
    // No dibujar si está fuera del canvas
    if (x > ctx.canvas.width || x < 0) return;

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, 2 * Math.PI);
    ctx.fillStyle = color;
    ctx.fill();

    ctx.font = '16px Arial';
    ctx.fillStyle = 'black';
    ctx.textAlign = 'center';
    ctx.fillText(label, x, y - 15);
}

function drawArrow(ctx, x1, y1, x2, y2, color, isVirtual = false) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;

    if (isVirtual) {
        ctx.setLineDash([5, 5]);
    } else {
        ctx.setLineDash([]);
    }

    // Cabeza de la flecha
    let headlen = 10;
    let angle = Math.atan2(y2 - y1, x2 - x1);
    // Evitar dibujar flecha si la línea es un punto (causa NaN)
    if (Math.abs(x1-x2) < 0.1 && Math.abs(y1-y2) < 0.1) return;

    ctx.lineTo(x2 - headlen * Math.cos(angle - Math.PI / 6), y2 - headlen * Math.sin(angle - Math.PI / 6));
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - headlen * Math.cos(angle + Math.PI / 6), y2 - headlen * Math.sin(angle + Math.PI / 6));

    ctx.stroke();
    ctx.setLineDash([]);
}

function drawAllRays(ctx, objX, objY, imgX, imgY, vertexX, principalAxis, f) {

    const focusX = vertexX + f;
    const isVirtual = imgX > vertexX;

    // --- Rayo 1 (Rojo): Paralelo -> Foco ---
    drawRayLine(ctx, objX, objY, vertexX, objY, 'red', false);
    drawRayLine(ctx, vertexX, objY, focusX, principalAxis, 'red', false, 0);
    if (isVirtual) {
        drawRayLine(ctx, vertexX, objY, imgX, imgY, 'red', true);
    }

    // --- Rayo 2 (Azul): Foco -> Paralelo ---
    let m2 = (objY - principalAxis) / (objX - focusX);
    let y_at_mirror = m2 * (vertexX - objX) + objY;
    drawRayLine(ctx, objX, objY, vertexX, y_at_mirror, 'blue', false);
    drawRayLine(ctx, vertexX, y_at_mirror, 0, y_at_mirror, 'blue', false);
    if (isVirtual) {
        drawRayLine(ctx, vertexX, y_at_mirror, imgX, imgY, 'blue', true);
    }

    // --- Rayo 3 (Morado): Vértice -> Simétrico ---
    drawRayLine(ctx, objX, objY, vertexX, principalAxis, 'purple', false);
    let y_reflected_target = principalAxis + (principalAxis - objY);
    let x_reflected_target = vertexX - (objX - vertexX);
    drawRayLine(ctx, vertexX, principalAxis, x_reflected_target, y_reflected_target, 'purple', false, 0);
    if (isVirtual) {
        drawRayLine(ctx, vertexX, principalAxis, imgX, imgY, 'purple', true);
    }
}

function drawAllConvexRays(ctx, objX, objY, imgX, imgY, vertexX, principalAxis, f) {

    const focusX = vertexX + f;

    // --- Rayo 1 (Rojo): Paralelo -> "Desde" Foco ---
    const y_at_mirror_ray1 = objY;
    drawRayLine(ctx, objX, objY, vertexX, y_at_mirror_ray1, 'red', false);
    drawRayLine(ctx, vertexX, y_at_mirror_ray1, focusX, principalAxis, 'red', true);

    let m_reflect_ray1 = (principalAxis - y_at_mirror_ray1) / (focusX - vertexX);
    let y_reflected_edge_ray1 = m_reflect_ray1 * (0 - vertexX) + y_at_mirror_ray1;
    drawRayLine(ctx, vertexX, y_at_mirror_ray1, 0, y_reflected_edge_ray1, 'red', false);


    // --- Rayo 2 (Azul): "Hacia" Foco -> Paralelo ---
    let m_inc_ray2 = (objY - principalAxis) / (objX - focusX);
    let y_at_mirror_ray2 = m_inc_ray2 * (vertexX - objX) + objY;
    drawRayLine(ctx, objX, objY, vertexX, y_at_mirror_ray2, 'blue', false);
    drawRayLine(ctx, vertexX, y_at_mirror_ray2, focusX, principalAxis, 'blue', true);
    drawRayLine(ctx, vertexX, y_at_mirror_ray2, 0, y_at_mirror_ray2, 'blue', false);

    // --- Rayo 3 (Morado): Vértice -> Simétrico ---
    drawRayLine(ctx, objX, objY, vertexX, principalAxis, 'purple', false);
    drawRayLine(ctx, vertexX, principalAxis, imgX, imgY, 'purple', true);

    let y_reflected_target_ray3 = principalAxis + (principalAxis - objY);
    let x_for_slope_ray3 = vertexX + (vertexX - objX);
    let m_reflect_ray3 = (y_reflected_target_ray3 - principalAxis) / (x_for_slope_ray3 - vertexX);
    let y_reflected_edge_ray3 = m_reflect_ray3 * (0 - vertexX) + principalAxis;
    drawRayLine(ctx, vertexX, principalAxis, 0, y_reflected_edge_ray3, 'purple', false);
}

// --- ¡NUEVAS FUNCIONES DE TRAZADO DE RAYOS PARA LENTES! ---

function drawAllBiconvexRays(ctx, objX, objY, imgX, imgY, centerX, principalAxis, f) {
    const focusX_near = centerX - f;
    const focusX_far = centerX + f;
    const isVirtual = imgX < centerX;

    // --- Rayo 1 (Rojo): Paralelo -> Foco Imagen (F') ---
    drawRayLine(ctx, objX, objY, centerX, objY, 'red', false);
    drawRayLine(ctx, centerX, objY, focusX_far, principalAxis, 'red', false, ctx.canvas.width);
    if (isVirtual) {
        drawRayLine(ctx, centerX, objY, imgX, imgY, 'red', true);
    }

    // --- Rayo 2 (Azul): Foco Objeto (F) -> Paralelo ---
    let m2 = (objY - principalAxis) / (objX - focusX_near);
    let y_at_lens = m2 * (centerX - objX) + objY;
    drawRayLine(ctx, objX, objY, centerX, y_at_lens, 'blue', false);
    drawRayLine(ctx, centerX, y_at_lens, ctx.canvas.width, y_at_lens, 'blue', false);
    if (isVirtual) {
        drawRayLine(ctx, centerX, y_at_lens, imgX, imgY, 'blue', true);
    }

    // --- Rayo 3 (Morado): Centro Óptico (O) -> Recto ---
    drawRayLine(ctx, objX, objY, centerX, principalAxis, 'purple', false, ctx.canvas.width);
    if (isVirtual) {
        drawRayLine(ctx, centerX, principalAxis, imgX, imgY, 'purple', true);
    }
}

function drawAllBiconcaveRays(ctx, objX, objY, imgX, imgY, centerX, principalAxis, f) {
    // f es negativo
    const focusX_near = centerX + f; // F' (izquierda)
    const focusX_far = centerX - f; // F (derecha)

    // --- Rayo 1 (Rojo): Paralelo -> "Desde" Foco F' ---
    drawRayLine(ctx, objX, objY, centerX, objY, 'red', false);
    drawRayLine(ctx, centerX, objY, focusX_near, principalAxis, 'red', true); // Punteada hacia el foco
    drawRayLine(ctx, centerX, objY, focusX_near, principalAxis, 'red', false, 0); // Refractada

    // --- Rayo 2 (Azul): "Hacia" Foco F -> Paralelo ---
    let m2 = (objY - principalAxis) / (objX - focusX_far);
    let y_at_lens = m2 * (centerX - objX) + objY;
    drawRayLine(ctx, objX, objY, centerX, y_at_lens, 'blue', false); // Incidente
    drawRayLine(ctx, centerX, y_at_lens, focusX_far, principalAxis, 'blue', true); // Punteada
    drawRayLine(ctx, centerX, y_at_lens, ctx.canvas.width, y_at_lens, 'blue', false); // Refractada

    // --- Rayo 3 (Morado): Centro Óptico (O) -> Recto ---
    drawRayLine(ctx, objX, objY, centerX, principalAxis, 'purple', false, ctx.canvas.width);
    drawRayLine(ctx, objX, objY, centerX, principalAxis, 'purple', true, 0); // Punteada hacia atrás
}

// --- FIN NUEVAS FUNCIONES DE TRAZADO ---

function drawRayLine(ctx, x1, y1, x2, y2, color, isDashed, extendTo = null) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);

    if (extendTo !== null) {
        let m = (y2 - y1) / (x2 - x1);
        if(Math.abs(x2 - x1) < 0.001) { // Evitar división por cero
            // Línea vertical, no se puede extender horizontalmente
            if (extendTo > x1) {
                ctx.lineTo(x1, ctx.canvas.height);
            } else {
                ctx.lineTo(x1, 0);
            }
        } else {
            let y_at_edge = m * (extendTo - x1) + y1;
            ctx.lineTo(extendTo, y_at_edge);
        }

    } else {
        ctx.lineTo(x2, y2);
    }

    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;

    if (isDashed) {
        ctx.setLineDash([4, 4]);
    } else {
        ctx.setLineDash([]);
    }

    ctx.stroke();
    ctx.setLineDash([]);
}