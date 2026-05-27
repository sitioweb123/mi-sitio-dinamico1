import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://127.0.0.1:8000/api/contactos/";

function App() {

  const [contactos, setContactos] = useState([]);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    mensaje: ""
  });

  const obtenerContactos = async () => {
    const res = await axios.get(API);
    setContactos(res.data);
  };

  useEffect(() => {
    obtenerContactos();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const guardarContacto = async () => {
    await axios.post(API, form);
    obtenerContactos();

    setForm({
      nombre: "",
      email: "",
      mensaje: ""
    });
  };

  const eliminarContacto = async (id) => {
    await axios.delete(`${API}${id}/`);
    obtenerContactos();
  };

  return (
    <div>

      {/* Banner */}
      <div className="bg-dark text-white text-center p-5">
        <h1>Mi Página Web Dinámica</h1>
        <p>React + Django + MySQL</p>

        <button className="btn btn-primary m-2">
          Ver Más
        </button>

        <button className="btn btn-success">
          Contactar
        </button>
      </div>

      {/* Imágenes */}
      <div className="container mt-5">
        <div className="row">

          <div className="col-md-4">
            <img
              src="https://picsum.photos/300/200"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-md-4">
            <img
              src="https://picsum.photos/301/200"
              className="img-fluid rounded"
            />
          </div>

          <div className="col-md-4">
            <img
              src="https://picsum.photos/302/200"
              className="img-fluid rounded"
            />
          </div>

        </div>
      </div>

      {/* Enlaces */}
      <div className="text-center mt-5">
        <a
          href="https://react.dev"
          target="_blank"
          className="btn btn-outline-primary m-2"
        >
          React
        </a>

        <a
          href="https://www.djangoproject.com/"
          target="_blank"
          className="btn btn-outline-success"
        >
          Django
        </a>
      </div>

      {/* Formulario CRUD */}
      <div className="container mt-5">

        <h2>Formulario de Contacto</h2>

        <input
          type="text"
          name="nombre"
          placeholder="Nombre"
          className="form-control mb-2"
          value={form.nombre}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="form-control mb-2"
          value={form.email}
          onChange={handleChange}
        />

        <textarea
          name="mensaje"
          placeholder="Mensaje"
          className="form-control mb-2"
          value={form.mensaje}
          onChange={handleChange}
        />

        <button
          className="btn btn-primary"
          onClick={guardarContacto}
        >
          Guardar
        </button>

        <hr />

        <h3>Contactos Registrados</h3>

        {
          contactos.map((c) => (
            <div
              key={c.id}
              className="card p-3 mb-2"
            >
              <h5>{c.nombre}</h5>
              <p>{c.email}</p>
              <p>{c.mensaje}</p>

              <button
                className="btn btn-danger"
                onClick={() => eliminarContacto(c.id)}
              >
                Eliminar
              </button>
            </div>
          ))
        }

      </div>

    </div>
  );
}

export default App;