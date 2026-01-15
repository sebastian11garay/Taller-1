class User {

  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password;
  }

  // Getter para nombre y email
  get userInfo() {
    return `Usuario: ${this.name}  Email: ${this.email}`;
  }

  // Setter para actualizar email
  set updateEmail(newEmail) {
    if (newEmail.includes("@")) {
      this.email = newEmail;
    } else {
      console.log("Error: Email no válido.");
    }
  }

  login() {
    console.log(`${this.name} ha iniciado sesión exitosamente`);
  }
}

// Herencia: Admin extiende de User
class Admin extends User {
  deleteUser(userName) {
    console.log(`¡Alerta! El administrador ${this.name} eliminó al usuario: ${userName}`);
  }

  // Polimorfismo: Sobrescritura de método
  login() {
    console.log(` Administrador ${this.name} ha ingresado al sistema`);
  }
}

const user1 = new User("Sebas", "sebas@mail.com", "1234");
console.log(user1.userInfo);
user1.login();

const admin1 = new Admin("Juan", "admin@web.com", "admin123");
admin1.login(); // Método sobrescrito
admin1.deleteUser("Sebas"); // Método exclusivo de Admin