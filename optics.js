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

            let imagePosition = 1 / (1 / focalLength - 1 / objectPosition);
            let magnification = -imagePosition / objectPosition;
            let imageHeight = magnification * objectHeight;

            let objX = vertexX + objectPosition;
            drawArrow(simCtx, objX, principalAxis, objX, principalAxis - objectHeight, 'green');
            drawAllRays(simCtx, objX, principalAxis - objectHeight, vertexX + imagePosition, principalAxis - imageHeight, vertexX, principalAxis, focalLength);
            let color = (imagePosition > 0) ? '#E67E22' : 'orange';
            drawArrow(simCtx, vertexX + imagePosition, principalAxis, vertexX + imagePosition, principalAxis - imageHeight, color, (imagePosition > 0));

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
    // **NOTA: Se cambió v_x de 0.6 a 0.5 para moverlo a la izquierda**

    // --- SECCIÓN 2.1: PARTES DEL ESPEJO CONVEXO ---
    const convexoPartsCanvas = document.getElementById('convexoPartsCanvas');
    if (convexoPartsCanvas) {
        const partsCtx = convexoPartsCanvas.getContext('2d');
        const p_axis = convexoPartsCanvas.height / 2;
        const v_x = convexoPartsCanvas.width * 0.5; // <-- CORRECCIÓN AQUÍ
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
        const v_x = convexoRay1Canvas.width * 0.5; // <-- CORRECCIÓN AQUÍ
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

        // 1. Incidente (paralelo)
        drawArrow(ray1Ctx, objX, objY, v_x, y_at_mirror_convex_ray1, 'red');
        // 2. Extensión virtual (punteada, desde el espejo HACIA el foco)
        drawArrow(ray1Ctx, v_x, y_at_mirror_convex_ray1, focusX, p_axis, 'red', true);
        // 3. Reflejado (real, se va "como si" viniera del foco)
        let m = (p_axis - y_at_mirror_convex_ray1) / (focusX - v_x);
        let y_at_edge = m * (0 - v_x) + y_at_mirror_convex_ray1;
        drawArrow(ray1Ctx, v_x, y_at_mirror_convex_ray1, 0, y_at_edge, 'red');
    }

    // --- SECCIÓN 2.3: RAYO CONVEXO 2 (FOCO -> PARALELO) ---
    const convexoRay2Canvas = document.getElementById('convexoRay2Canvas');
    if (convexoRay2Canvas) {
        const ray2Ctx = convexoRay2Canvas.getContext('2d');
        const p_axis = convexoRay2Canvas.height / 2;
        const v_x = convexoRay2Canvas.width * 0.5; // <-- CORRECCIÓN AQUÍ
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
        drawArrow(ray2Ctx, objX, objY, v_x, y_at_mirror, 'blue'); // Incidente (hasta el espejo)
        drawArrow(ray2Ctx, v_x, y_at_mirror, focusX, p_axis, 'blue', true);
        drawArrow(ray2Ctx, v_x, y_at_mirror, 0, y_at_mirror, 'blue');
    }

    // --- SECCIÓN 2.4: RAYO CONVEXO 3 (VÉRTICE) ---
    const convexoRay3Canvas = document.getElementById('convexoRay3Canvas');
    if (convexoRay3Canvas) {
        const ray3Ctx = convexoRay3Canvas.getContext('2d');
        const p_axis = convexoRay3Canvas.height / 2;
        const v_x = convexoRay3Canvas.width * 0.5; // <-- CORRECCIÓN AQUÍ
        const obj_pos = -200;
        const obj_h = 100;

        drawPrincipalAxis(ray3Ctx, convexoRay3Canvas, p_axis);
        drawConvexMirror(ray3Ctx, v_x, p_axis);
        drawPoint(ray3Ctx, 'V', v_x, p_axis, 'black');
        drawArrow(ray3Ctx, v_x + obj_pos, p_axis, v_x + obj_pos, p_axis - obj_h, 'green');

        const objX = v_x + obj_pos;
        const objY = p_axis - obj_h;

        // 1. Incidente (al vértice)
        drawArrow(ray3Ctx, objX, objY, v_x, p_axis, 'purple');

        // 2. Reflejado (simétrico)
        let y_reflected_target = p_axis + (p_axis - objY);
        let x_reflected_target = v_x + (v_x - objX);
        let m = (y_reflected_target - p_axis) / (x_reflected_target - v_x);
        let y_at_edge = m * (0 - v_x) + p_axis;
        drawArrow(ray3Ctx, v_x, p_axis, 0, y_at_edge, 'purple');

        // 3. Extensión virtual (punteada)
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
        const vertexX = convexSimCanvas.width * 0.5; // <-- CORRECCIÓN AQUÍ

        function drawConvexSimulation() {
            let objectPosition = parseFloat(convexObjPosSlider.value);
            let objectHeight = parseFloat(convexObjHeightSlider.value);
            let focalLength = parseFloat(convexFocalLenSlider.value);

            simCtx.clearRect(0, 0, convexSimCanvas.width, convexSimCanvas.height);
            drawPrincipalAxis(simCtx, convexSimCanvas, principalAxis);
            drawConvexMirror(simCtx, vertexX, principalAxis);
            drawPoint(simCtx, 'F', vertexX + focalLength, principalAxis, 'blue');
            drawPoint(simCtx, 'C', vertexX + 2 * focalLength, principalAxis, 'red');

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

function drawRayLine(ctx, x1, y1, x2, y2, color, isDashed, extendTo = null) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);

    if (extendTo !== null) {
        let m = (y2 - y1) / (x2 - x1);
        if(Math.abs(x2 - x1) < 0.001) { // Evitar división por cero
            m = Infinity;
        }

        let y_at_edge;
        if (m === Infinity) {
            y_at_edge = (y2 > y1) ? ctx.canvas.height : -ctx.canvas.height; // Extender verticalmente
        } else {
            y_at_edge = m * (extendTo - x1) + y1;
        }
        ctx.lineTo(extendTo, y_at_edge);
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