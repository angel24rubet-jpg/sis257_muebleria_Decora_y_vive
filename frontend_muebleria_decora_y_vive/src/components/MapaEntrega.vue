<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const emit = defineEmits<{
  (
    e: "ubicacionSeleccionada",
    datos: {
      direccion: string;
      latitud: number;
      longitud: number;
    },
  ): void;
}>();

const mapaContenedor = ref<HTMLDivElement | null>(null);
const direccion = ref("");
const cargandoDireccion = ref(false);

let mapa: L.Map | null = null;
let marcador: L.Marker | null = null;

const iconoMarcador = L.icon({
  iconUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
  iconRetinaUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
  shadowUrl:
    "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

async function obtenerDireccion(lat: number, lng: number) {
  cargandoDireccion.value = true;

  try {
    const respuesta = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lng}`,
    );

    if (!respuesta.ok) {
      throw new Error("No se pudo obtener la dirección");
    }

    const datos = await respuesta.json();

    direccion.value = datos.display_name || "Dirección no identificada";

    emit("ubicacionSeleccionada", {
      direccion: direccion.value,
      latitud: lat,
      longitud: lng,
    });
  } catch {
    direccion.value = "No se pudo obtener la dirección. Intenta nuevamente.";
  } finally {
    cargandoDireccion.value = false;
  }
}

function seleccionarUbicacion(lat: number, lng: number) {
  if (!mapa) return;

  if (!marcador) {
    marcador = L.marker([lat, lng], {
      icon: iconoMarcador,
      draggable: true,
    }).addTo(mapa);

    marcador.on("dragend", () => {
      const posicion = marcador?.getLatLng();

      if (posicion) {
        obtenerDireccion(posicion.lat, posicion.lng);
      }
    });
  } else {
    marcador.setLatLng([lat, lng]);
  }

  obtenerDireccion(lat, lng);
}

onMounted(() => {
  if (!mapaContenedor.value) return;

  mapa = L.map(mapaContenedor.value).setView([-19.0196, -65.2619], 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    maxZoom: 19,
  }).addTo(mapa);

  mapa.on("click", (evento: L.LeafletMouseEvent) => {
    seleccionarUbicacion(evento.latlng.lat, evento.latlng.lng);
  });
});

onBeforeUnmount(() => {
  if (mapa) {
    mapa.remove();
    mapa = null;
  }
});
</script>

<template>
  <div class="mapa-entrega">
    <div class="indicacion-mapa">
      <i class="pi pi-map-marker"></i>
      Haz clic en el mapa para seleccionar tu dirección de entrega. También
      puedes mover el marcador.
    </div>

    <div ref="mapaContenedor" class="mapa-contenedor"></div>

    <div class="direccion-seleccionada">
      <strong>Ubicación seleccionada:</strong>

      <p v-if="cargandoDireccion">Obteniendo dirección...</p>

      <p v-else-if="direccion">
        {{ direccion }}
      </p>

      <p v-else>Todavía no seleccionaste una ubicación.</p>
    </div>
  </div>
</template>

<style scoped>
.mapa-entrega {
  width: 100%;
}

.indicacion-mapa {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px;
  margin-bottom: 10px;
  background: #f5f0e8;
  color: #75685c;
  font-size: 11px;
}

.indicacion-mapa i {
  color: #a17e55;
  font-size: 16px;
}

.mapa-contenedor {
  width: 100%;
  height: 380px;
  border: 1px solid #e3dcd2;
  z-index: 1;
}

.direccion-seleccionada {
  margin-top: 12px;
  padding: 12px;
  background: #faf8f4;
  border: 1px solid #e3dcd2;
  color: #49382e;
  font-size: 11px;
  overflow-wrap: anywhere;
}

.direccion-seleccionada p {
  margin: 6px 0 0;
  color: #75685c;
  line-height: 1.5;
}
</style>
