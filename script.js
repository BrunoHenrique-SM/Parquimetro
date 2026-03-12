class Parquimetro {
    constructor() {
        this.minutos = 0;
        this.horas = 0;
        this.valor = 0;
        this.minutosCronometro = null;
        this.horasCronometro = null;
        this.segundosCronometro = null;
    }

    limpaDisplay() {
        this.minutos = 0;
        this.horas = 0;
        clearInterval(this.minutosCronometro);
        clearInterval(this.horasCronometro);
        clearInterval(this.segundosCronometro);
        const display = document.getElementById('tempo');
        display.textContent = '00:00:00';
    }
    

    defineValor() {
        const parametros = ["1,001.00", "1,751.75", "3,003.00"];
        const inputValor = document.getElementById('valor').value.slice(0, 4);
        for (let i of parametros) {
            if (i.includes(inputValor)) {
                this.valor = Number(i.slice(4, 8));
                break;
            }
        }
    }

    defineTempo() {
        switch (this.valor) {
            case 1:
                this.minutos = 30;
                this.horas = 0;
                break;
            case 1.75:
                this.minutos = 60;
                this.horas = 1;
                break;
            case 3:
                this.minutos = 120;
                this.horas = 2;
                break;
            default:
                this.minutos = 0;
                this.horas = 0;
        }
    }

    comecarContagem() {
        let segundos = 60;
        const display = document.getElementById('tempo');

        
        if (this.horas === 0) {
            display.textContent = `00:${String(this.minutos).padStart(2, '0')}:00`;
            this.minutos--;
            
        } else {
            display.textContent = `0${this.horas}:00:00`;
            this.horas--;
            this.minutos = 59; 
        }



        this.horasCronometro = setInterval(() => {
            if (this.horas > 0) {
                this.horas--;
            }
            if (this.horas === 0) {
                clearInterval(this.horasCronometro);
            }
        }, 3600000);

        this.minutosCronometro = setInterval(() => {
            if (this.minutos > 0) {
                this.minutos--;
            }
            if (this.minutos === -2 && this.horas === 0) {
                clearInterval(this.minutosCronometro);
            }

            if (this.minutos <= 0 && this.horas === 0) {
                this.minutos --;
                
                
                
            }
            if (this.minutos === 0 && this.horas > 0) {
                this.minutos = 59;
                
            }

            
        }, 60000);

        this.segundosCronometro = setInterval(() => {
            
                
            
            if (this.minutos === -2 &&  segundos === 0) {
                clearInterval(this.segundosCronometro);
                display.textContent = '00:00:00';
                return;
            }

            segundos--;
            if (segundos < 0) {
                segundos = 59;
            }

            display.textContent = `0${this.horas}:${String(this.minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;

            if (this.minutos <= 0 && this.horas === 0 ) {
                display.textContent = `0${this.horas}:00:${String(segundos).padStart(2, '0')}`;
            }
        }, 1000);
    }

    iniciarTempo() {
        this.limpaDisplay();
        this.defineValor();
        if (this.valor === 0 || isNaN(this.valor)) {
            alert('Valor inválido. Por favor, insira R$1,00, R$1,75 ou R$3,00.');
            return;
        }
        this.defineTempo();
        this.comecarContagem();
    }

    min30() {
        this.limpaDisplay();
        this.minutos = 30;
        this.horas = 0;
        this.comecarContagem();
    }

    min60() {
        this.limpaDisplay();
        this.minutos = 0;
        this.horas = 1;
        this.comecarContagem();
    }

    min120() {
        this.limpaDisplay();
        this.minutos = 0;
        this.horas = 2;
        this.comecarContagem();
    }
}

const vaga0 = new Parquimetro();