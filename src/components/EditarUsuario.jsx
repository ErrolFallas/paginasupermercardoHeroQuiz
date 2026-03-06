import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ServicesUsuario from '../services/ServicesUsuario.jsx'
import Swal from 'sweetalert2'

function EditarUsuario() {
/* METODO PATCH con el metodo Ruta independiente tipo página de edición */
    const { id } = useParams()/* usar parametro, cual el mismo de la ruta, el parametro unico es el id */
    const navigate = useNavigate()

    const [datos, setDatos] = useState({
        nombre: "",
        contraseña: ""
    })

    useEffect(() => {
        async function cargarUsuario() {
            const usuario = await ServicesUsuario.getUsuariobyID(id)

            setDatos({
                nombre: usuario.nombre,
                contraseña: usuario.contraseña
            })
        }

        cargarUsuario()
    }, [id])


    function manejarCambios(e) {
        const { name, value } = e.target

        setDatos(prev => {
            return {
                ...prev,
                [name]: value
            }
        })
    }


    async function guardarCambios() {
        if (!datos.nombre.trim() || !datos.contraseña.trim()) { /* condicionantes antes de hacer el patch y se termine la funcion guardar */
            Swal.fire({
                title: '¡error!',
                text: 'todos los campos deben estar llenos',
                icon: 'warning',
                confirmButtonText: 'Aceptar'
            });
        } else {
            if (datos.contraseña.length < 6) {
                Swal.fire({
                    title: 'Contraseña inválida',
                    text: 'La contraseña debe tener al menos 6 caracteres',
                    icon: 'warning',
                    confirmButtonText: 'Aceptar'
                })
            } else {
                await ServicesUsuario.updatePatchUsuario(id, datos)
                Swal.fire({
                    title: "inicio exitoso",
                    text: "credenciales correctas",
                    icon: "success",
                    confirmButtonText: "OK"
                }).then(() => {
                    navigate("/PerfilUsuario")

                })
            }
        }


    }


    return (
        <div id="editar-usuario-container" className="editar-usuario-container">
            <section id="editar-usuario-section" className="editar-usuario-section">
                <h2 className="editar-usuario-title">Editar Usuario</h2>
                <div id='editar-usuario-nombre'>
                    <label>Nombre</label>
                    <input name="nombre" value={datos.nombre} onChange={manejarCambios} />
                </div>

                <div id='editar-usuario-contraseña'>
                    <label>Contraseña</label>
                    <input name="contraseña" value={datos.contraseña} onChange={manejarCambios} />
                </div>

                <br />
                <div id="editar-usuario-buttons" className="editar-usuario-buttons">
                    <button className="editar-usuario-btn guardar-btn" onClick={guardarCambios}> Guardar</button>

                    <button className="editar-usuario-btn cancelar-btn" onClick={() => navigate("/PerfilUsuario")}>Cancelar</button>
                </div>
            </section>
        </div>
    )
}

export default EditarUsuario