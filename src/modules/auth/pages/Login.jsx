import Input from '../components/Input.jsx'
import { useForm } from 'react-hook-form'

function Login() {
    
    const { 
        register, 
        handleSubmit, 
        formState: {errors}
    } = useForm( {mode: "onChange"} );

    const onSubmit = handleSubmit((data) => {
        console.log(data);
    });

    const rules = {
        username: { 
            required: "El nombre de usuario es obligatorio", 
            minLength: { 
                value: 5, 
                message: "El nombre de usuario debe tener al menos 5 caracteres" 
            } 
        },
        password: {
            required: "La contraseña es obligatoria",
            minLength: {
                value: 8,
                message: "La contraseña debe tener al menos 8 caracteres"
            }
        }
    };  

    return (
        
        <form onSubmit = {onSubmit}>
            
            <Input 
                type = "text" 
                id = "username"
                label = "Username"
                register = { register }
                rules = { rules.username }
                error = { errors.username }
            />
            
            <Input 
                type = "password" 
                id = "password"
                label = "Password"
                register = { register }
                rules = { rules.password }
                error = { errors.password }
            />

            <button type = "submit">Submit</button>

        </form>

    );

}

export default Login;