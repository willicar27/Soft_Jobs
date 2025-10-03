import { Pool } from 'pg';
import bcryptjs from 'bcryptjs';

const pool = new Pool ({
    host: 'localhost',
    user: 'postgres',
    password: 'williamc',
    database: 'softjobs',
    allowExitOnIdle: true
});

const registrarUsuario = async (usuario) => {
    let { email, password, rol, lenguage } = usuario;
    const passwordEncriptado = bcryptjs.hashSync(password, 10); //agrege un salt para hacer un poco mas seguro el acceso.
    const values = [email,passwordEncriptado, rol, lenguage];
    const consulta = "INSERT INTO usuarios values (DEFAULT, $1, $2, $3, $4)";
    await pool.query(consulta, values)
};

const verificarCredenciales = async (email, password) => {
    const consulta = "SELECT * FROM usuarios WHERE email = $1";
    const values = [email];
    const {rows } = await pool.query (consulta, values);
    
    if (!rows.length) {
        throw { code: 401, message: "Los datos ingresados no son validos"};
    }

    const usuario = rows[0];
    const passwordCorrecto = bcryptjs.compareSync(password, usuario.password);

    if (!passwordCorrecto) {
        throw { code: 401, message: "Los datos ingresados no son validos"};
    }
    return usuario;
}


export const softModel = {
    registrarUsuario,
    verificarCredenciales,
  
}