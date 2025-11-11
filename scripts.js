// =============================================
// === INICIAMOS JS DESPUÉS DE CARGAR EL DOM ===
// =============================================
document.addEventListener('DOMContentLoaded', () => {

  // ====================================
  // === VARIABLES GLOBALES DE LA APP ===
  // ====================================
  
  // -------- Elementos del DOM ---------
  const SELECTOR_PRODUCTO = document.getElementById('product-selector');
  const IMPRIMIR_PRODUCTO = document.getElementById('print-selection');
  const BTN_CONFIRMAR_PRODUCTO = document.getElementById('confirm-selection');
  const BTN_PAGAR_PRODUCTO = document.getElementById('btn-pay-product');
  const INSERTAR_MONEDAS = document.getElementById('coins-container');
  const IMPRIMIR_MONEDAS = document.getElementById('coins-introduced');
  
  // ------- Variables de Estado --------
  let productoSeleccionado = null;
  let monedasInsertadas = [];

  // ----------- Constantes -------------
  const MONEDAS_VALIDAS = [200, 200, 50, 20, 10]; // Monedas expresadas en céntimos
  const IMPORTE_MAXIMO = 500; // Máximo de 5€ expresado en céntimos

  // ====================================
  // ======= FUNCIONES AUXILIARES =======
  // ====================================

  // ------ Formatear céntimos a € ------
  function formatearEuros(centimos) {
    return (centimos / 100).toFixed(2).replace('.', ',') + '€'; // Ejemplo: '350' => '3,50€'
  }

  // ------- Información Producto -------
  function obtenerInfoSelect() {
    return {
      text: SELECTOR_PRODUCTO.options[SELECTOR_PRODUCTO.selectedIndex].text,
      value: parseInt(SELECTOR_PRODUCTO.value)
    };
  }

  // ---------- Resetear la APP ---------

  // ---------- CALCULAR CAMBIO ---------
  function calcularCambio(centimos) {
    const CAMBIO = [];
    let restoCambio = centimos;
    for (let moneda of MONEDAS_VALIDAS) {
      while (restoCambio >= moneda) {
        CAMBIO.push(moneda);
        restoCambio -= moneda;
      }
    }
    return CAMBIO;
  }

  // ====================================
  // ========= EVENTS LISTENER ==========
  // ====================================

  // ------- Seleccionar Producto -------
  SELECTOR_PRODUCTO.addEventListener('change', () => {
    const DATA = obtenerInfoSelect();
    productoSeleccionado = {
      nombre: DATA.text,
      precio: DATA.value
    }
    const precioFormateado = formatearEuros(productoSeleccionado.precio);

    /* Imprimir producto seleccionado y su precio incluyendo
        estilos para sobrrescribir los que hubiera antes
    */
    IMPRIMIR_PRODUCTO.innerHTML =`
      <p>Has seleccionado: </p>
      <h3>${DATA.text}</h3>
      <p>Y cuesta: </p>
      <h3>${precioFormateado}</h3>`
    IMPRIMIR_PRODUCTO.style.background = 'rgba(255, 255, 255, 0.6)';
    IMPRIMIR_PRODUCTO.style.color = 'black';
  })

  // -------- Confirmar Producto --------
  BTN_CONFIRMAR_PRODUCTO.addEventListener('click', () => {
    if (SELECTOR_PRODUCTO.selectedIndex !== 0) {
      SELECTOR_PRODUCTO.disabled = true;
      SELECTOR_PRODUCTO.style.cursor = 'not-allowed';
      SELECTOR_PRODUCTO.style.opacity = '0.6';
      IMPRIMIR_PRODUCTO.style.background = 'rgba(109, 175, 109, 1)';
      INSERTAR_MONEDAS.disabled = false;
      BTN_PAGAR_PRODUCTO.disbled = false;
      BTN_PAGAR_PRODUCTO.style.cursor = 'pointer';
      BTN_PAGAR_PRODUCTO.style.opacity = '1';
    } else {
      IMPRIMIR_PRODUCTO.textContent = '¡Seleccione un producto!';
      IMPRIMIR_PRODUCTO.style.color = 'white';
      IMPRIMIR_PRODUCTO.style.background = 'rgba(253, 124, 124, 0.6)';
      IMPRIMIR_PRODUCTO.style.fontSize = '1.2rem';
    }
  })

  // -------- Introducir Monedas --------
  document.getElementById('coins-container').addEventListener('click', function(event)  {
    if (event.target.classList.contains('moneda-grande') || event.target.classList.contains('moneda-pequena')) {
      const valor_moneda = parseInt(event.target.dataset.valor);
      insertarMoneda(valor_moneda);
    }
    
    function insertarMoneda(valorCentimos) {
      const totalACTUAL = monedasInsertadas.reduce((sum, m) => sum + m, 0);
      if (totalACTUAL + valorCentimos > IMPORTE_MAXIMO) {
        monedasInsertadas = [];
        IMPRIMIR_MONEDAS.innerHTML = `
        <p>El importe máximo a introducir es de <span>5,00€</span></p>`
        IMPRIMIR_MONEDAS.style.background = 'rgba(253, 124, 124, 0.6)';

        INSERTAR_MONEDAS.style.opacity = '0.5';
        INSERTAR_MONEDAS.style.pointerEvents = 'none';

        // Temporizador para que se resetee automáticamente
        setTimeout(() => {
          IMPRIMIR_MONEDAS.textContent = '0,00€';
          IMPRIMIR_MONEDAS.style.background = '';

          INSERTAR_MONEDAS.style.opacity = '1';
          INSERTAR_MONEDAS.style.pointerEvents = 'auto';
          
        }, 3000);
        return;
      }
      
      monedasInsertadas.push(valorCentimos);
      const nuevoTOTAL = totalACTUAL + valorCentimos;

      IMPRIMIR_MONEDAS.textContent = formatearEuros(nuevoTOTAL);

      if (nuevoTOTAL >= productoSeleccionado.precio) {
        BTN_PAGAR_PRODUCTO.disabled = false;
        BTN_PAGAR_PRODUCTO.style.cursor = 'pointer';
        BTN_PAGAR_PRODUCTO.style.opacity = '1';
      }
    }
  })

  // ---------- Pagar Producto ----------

  // ------- Reseteado de la APP (Botón) --------
  document.getElementById('reset-product').addEventListener('click', () => {
      SELECTOR_PRODUCTO.selectedIndex = 0;
      IMPRIMIR_PRODUCTO.style.background = 'rgba(255, 255, 255, 0.6)';
      IMPRIMIR_PRODUCTO.textContent = 'Tu selección aparecerá aquí.';
      IMPRIMIR_PRODUCTO.style.color = 'grey';
      IMPRIMIR_PRODUCTO.style.fontSize = '1rem';
      SELECTOR_PRODUCTO.disabled = false;
      SELECTOR_PRODUCTO.style.cursor = 'default';
      SELECTOR_PRODUCTO.style.opacity = '1';
      BTN_PAGAR_PRODUCTO.disabled = true;
      BTN_PAGAR_PRODUCTO.style.cursor = 'not-allowed';
      BTN_PAGAR_PRODUCTO.style.opacity = '0.6';
      productoSeleccionado = null;
      monedasInsertadas = [];
    })

  // ====================================
  // ===== INICIALIZACIÓN DE LA APP =====
  // ====================================

  // ---- Reseteo inicial de la APP -----

















})