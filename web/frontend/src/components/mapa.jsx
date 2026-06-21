// import { GoogleMap, Marker, LoadScript } from "@react-google-maps/api";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents
} from "react-leaflet";

// function EventMap({ latitude, longitude }) {

//   const center = {
//     lat: parseFloat(latitude),
//     lng: parseFloat(longitude)
//   };

//   return (
//     <LoadScript googleMapsApiKey="SUA_API_KEY">
//       <GoogleMap
//         mapContainerStyle={{
//           width: "100%",
//           height: "400px"
//         }}
//         center={center}
//         zoom={15}
//       >
//         <Marker position={center} />
//       </GoogleMap>
//     </LoadScript>
//   );
// }

// export default EventMap;

function Mapa({ setExpForm, expForm }) {

  useMapEvents({

    click(e) {

      setExpForm({
        ...expForm,
        latitude: e.latlng.lat,
        longitude: e.latlng.lng
      });

    }

  });

  if (!expForm.latitude) return null;

  return (
    <Marker
      position={[
        expForm.latitude,
        expForm.longitude
      ]}
    />
  );
}
export default Mapa;