import datosJSON from "../datos.json"; // ya importados como lista de objetos
function MostrarJSONComponent() {
  const datos = JSON.parse(JSON.stringify(datosJSON), (key, value) => { // convierte json en cadena texto stringify y volverlo a reactivar desglosando key y value 
    if (key == "usuario") return "👤 Pregunta: " + value; // filtramos clave objeto para saber si es pregunta o respuesta
    if (key == "chatbot") return "❇️ Respuesta: " + value;
    return value;
  });

  const listaDeMensajes = datos.map(function (frase) { // recorremos con map -- cada {} una caja de pregunta respuesta
    return (
      <div className="cajaMensaje"> 
        <p>{frase.usuario}</p>
        <p>{frase.chatbot}</p>
      </div>
    );
  });
  return (
    <div className="general">
      <h1>Asistente turístico</h1>
      {listaDeMensajes}
    </div>
  );
}

export default MostrarJSONComponent;
