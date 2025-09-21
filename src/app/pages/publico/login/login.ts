import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { LoginServices } from '../../../services/login/login';
import { ThisReceiver } from '@angular/compiler';
import { FormsModule } from '@angular/forms';
import { Title } from '@angular/platform-browser';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [RouterModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  Title = 'Iniciar sesion'
  correo = ''
  contrasena = ''

  constructor(
    private loginServices: LoginServices,
    private router: Router,
    private TitleService: Title
  ){this.TitleService.setTitle(this.Title);}

  iniciarSesion(){
    this.loginServices.login({ correo: this.correo, contrasena: this.contrasena}).subscribe({
      next: (res)=>{
        this.loginServices.guardarToken(res.token)

        const payload = JSON.parse(atob(res.token.split('.')[1]));
        const rol = payload.rol;
        const nombre = payload.nombre;
        const id = payload.id_usuario;

        // Guardar nombre y rol para mostrar en el sidebar
        localStorage.setItem('usuario', JSON.stringify({ rol, nombre, id }));

        if (rol === 'Administrador') this.router.navigate(['/panelAdmin/usuarios'])
        else if (rol === 'Psicologo') this.router.navigate(['/panelPsicologo/citas'])
        else if (rol === 'Instructor') this.router.navigate(['/panelInstructor/remitirAprendiz'])
        else if (rol === 'Comite') this.router.navigate(['/panelInstructor/remitirAprendiz'])
        else this.loginServices.logout()
      },
      error: () => alert('Credenciales incorrectas')
    })
  }


}
