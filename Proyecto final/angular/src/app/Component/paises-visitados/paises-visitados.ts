import { Component, OnInit, signal } from '@angular/core';
import { Paises } from '../../Services/paises';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-paises-visitados',
  standalone: false,
  templateUrl: './paises-visitados.html',
  styleUrl: './paises-visitados.css',
})
export class PaisesVisitados implements OnInit {
  constructor(
    private paisesService: Paises,
    private sanitizer: DomSanitizer,
  ) {}
  paisesVisitados = signal<any[]>([]);
  svgContent!: SafeHtml;
  paisSeleccionado = '';
  loading = signal(false);

  mensajeExito = signal('');
  mensajeError = signal('');
  paises = [
  'Afganistán',
  'Albania',
  'Alemania',
  'Andorra (NO MAPA)',
  'Angola (NO MAPA)',
  'Antigua y Barbuda (NO MAPA)',
  'Arabia Saudita',
  'Argelia',
  'Argentina (NO MAPA)',
  'Armenia',
  'Australia (NO MAPA)',
  'Austria',
  'Azerbaiyán (NO MAPA)',
  'Bahamas (NO MAPA)',
  'Baréin',
  'Bangladés',
  'Barbados',
  'Bielorrusia',
  'Bélgica',
  'Belice',
  'Benín',
  'Bután',
  'Bolivia',
  'Bosnia y Herzegovina',
  'Botsuana',
  'Brasil',
  'Brunéi',
  'Bulgaria',
  'Burkina Faso',
  'Burundi',
  'Cabo Verde (NO MAPA)',
  'Camboya',
  'Camerún',
  'Canadá (NO MAPA)',
  'Chad',
  'Chile (NO MAPA)',
  'China (NO MAPA)',
  'Chipre (NO MAPA)',
  'Colombia',
  'Comoras (NO MAPA)',
  'Congo',
  'Corea del Norte',
  'Corea del Sur',
  'Costa de Marfil',
  'Costa Rica',
  'Croacia',
  'Cuba',
  'Dinamarca (NO MAPA)',
  'Dominica',
  'Ecuador',
  'Egipto',
  'El Salvador',
  'Emiratos Árabes Unidos',
  'Eritrea',
  'Eslovaquia',
  'Eslovenia',
  'España',
  'Estados Unidos (NO MAPA)',
  'Estonia',
  'Esuatini',
  'Etiopía',
  'Filipinas (NO MAPA)',
  'Finlandia',
  'Fiyi (NO MAPA)',
  'Francia (NO MAPA)',
  'Gabón',
  'Gambia',
  'Georgia',
  'Ghana',
  'Granada',
  'Grecia (NO MAPA)',
  'Guatemala',
  'Guinea',
  'Guinea-Bisáu',
  'Guinea Ecuatorial',
  'Guyana',
  'Haití',
  'Honduras',
  'Hungría',
  'India',
  'Indonesia (NO MAPA)',
  'Irak',
  'Irán',
  'Irlanda',
  'Islandia',
  'Islas Marshall',
  'Islas Salomón (NO MAPA)',
  'Israel',
  'Italia (NO MAPA)',
  'Jamaica',
  'Japón (NO MAPA)',
  'Jordania',
  'Kazajistán',
  'Kenia',
  'Kirguistán',
  'Kiribati (NO MAPA)',
  'Kuwait',
  'Laos',
  'Lesoto',
  'Letonia',
  'Líbano',
  'Liberia',
  'Libia',
  'Liechtenstein (NO MAPA)',
  'Lituania',
  'Luxemburgo',
  'Madagascar',
  'Malasia (NO MAPA)',
  'Malaui',
  'Macedonia',
  'Maldivas',
  'Malí',
  'Malta (NO MAPA)',
  'Marruecos',
  'Mauricio (NO MAPA)',
  'Mauritania',
  'México',
  'Micronesia (Estados Federados de) (NO MAPA)',
  'Moldavia',
  'Mónaco (NO MAPA)',
  'Mongolia',
  'Montenegro',
  'Mozambique',
  'Myanmar',
  'Namibia',
  'Nauru',
  'Nepal',
  'Nicaragua',
  'Níger',
  'Nigeria',
  'Noruega (NO MAPA)',
  'Nueva Zelanda (NO MAPA)',
  'Omán (NO MAPA)',
  'Países Bajos',
  'Pakistán',
  'Palaos',
  'Panamá',
  'Papúa Nueva Guinea (NO MAPA)',
  'Paraguay',
  'Perú',
  'Polonia',
  'Portugal',
  'Reino Unido (NO MAPA)',
  'República Centroafricana',
  'República Checa',
  'República Democrática del Congo',
  'República Dominicana',
  'Ruanda',
  'Rumanía',
  'Rusia (NO MAPA)',
  'Samoa (NO MAPA)',
  'San Cristóbal y Nieves (NO MAPA)',
  'San Marino (NO MAPA)',
  'San Vicente y las Granadinas',
  'Santa Lucía',
  'Santo Tomé y Príncipe (NO MAPA)',
  'Senegal',
  'Serbia',
  'Seychelles (NO MAPA)',
  'Sierra Leona',
  'Singapur (NO MAPA)',
  'Siria',
  'Somalia',
  'Sri Lanka',
  'Sudáfrica',
  'Sudán',
  'Sudán del Sur',
  'Suecia',
  'Suiza',
  'Surinam',
  'Tailandia',
  'Tanzania',
  'Tayikistán',
  'Timor Oriental',
  'Togo',
  'Tonga (NO MAPA)',
  'Trinidad y Tobago (NO MAPA)',
  'Túnez',
  'Turkmenistán',
  'Turquía (NO MAPA)',
  'Tuvalu',
  'Ucrania',
  'Uganda',
  'Uruguay',
  'Uzbekistán',
  'Vanuatu (NO MAPA)',
  'Venezuela',
  'Vietnam',
  'Yemen',
  'Yibuti',
  'Zambia',
  'Zimbabue',
  'Palestina',
  'Vaticano (NO MAPA)',
];

  paisACodigo: any = {
    Afganistán: 'AF',
    Albania: 'AL',
    Alemania: 'DE',
    'Arabia Saudita': 'SA',
    Argelia: 'DZ',
    Armenia: 'AM',
    Austria: 'AT',
    Bangladés: 'BD',
    Barbados: 'BB',
    Baréin: 'BH',
    Belice: 'BZ',
    Benín: 'BJ',
    Bielorrusia: 'BY',
    Bolivia: 'BO',
    'Bosnia y Herzegovina': 'BA',
    Botsuana: 'BW',
    Brasil: 'BR',
    Brunéi: 'BN',
    Bulgaria: 'BG',
    'Burkina Faso': 'BF',
    Burundi: 'BI',
    Camboya: 'KH',
    Camerún: 'CM',
    Chad: 'TD',
    Colombia: 'CO',
    'Costa Rica': 'CR',
    'Costa de Marfil': 'CI',
    Croacia: 'HR',
    Cuba: 'CU',
    Dominica: 'DM',
    Ecuador: 'EC',
    Egipto: 'EG',
    Congo: "CG",
    'El Salvador': 'SV',
    'Emiratos Árabes Unidos': 'AE',
    Eritrea: 'ER',
    Eslovaquia: 'SK',
    Eslovenia: 'SI',
    España: 'ES',
    Estonia: 'EE',
    Esuatini: 'SZ',
    Etiopía: 'ET',
    Finlandia: 'FI',
    Gabón: 'GA',
    Gambia: 'GM',
    Georgia: 'GE',
    Ghana: 'GH',
    Granada: 'GD',
    Guatemala: 'GT',
    Guinea: 'GN',
    'Guinea-Bisáu': 'GW',
    'Guinea Ecuatorial': 'GQ',
    Guyana: 'GY',
    Haití: 'HT',
    Honduras: 'HN',
    Hungría: 'HU',
    India: 'IN',
    Irak: 'IQ',
    Irán: 'IR',
    Irlanda: 'IE',
    Islandia: 'IS',
    Israel: 'IL',
    Jamaica: 'JM',
    Jordania: 'JO',
    Kazajistán: 'KZ',
    Kenia: 'KE',
    Kirguistán: 'KG',
    Kuwait: 'KW',
    Laos: 'LA',
    Lesoto: 'LS',
    Letonia: 'LV',
    Líbano: 'LB',
    Liberia: 'LR',
    Libia: 'LY',
    Lituania: 'LT',
    Luxemburgo: 'LU',
    Madagascar: 'MG',
    Malaui: 'MW',
    Maldivas: 'MV',
    Malí: 'ML',
    Marruecos: 'MA',
    Mauritania: 'MR',
    México: 'MX',
    Moldavia: 'MD',
    Mongolia: 'MN',
    Montenegro: 'ME',
    Mozambique: 'MZ',
    Myanmar: 'MM',
    Namibia: 'NA',
    Nauru: 'NR',
    Nepal: 'NP',
    Nicaragua: 'NI',
    Níger: 'NE',
    Nigeria: 'NG',
    'Países Bajos': 'NL',
    Pakistán: 'PK',
    Palaos: 'PW',
    Panamá: 'PA',
    Paraguay: 'PY',
    Perú: 'PE',
    Polonia: 'PL',
    Portugal: 'PT',
    'República Centroafricana': 'CF',
    'República Checa': 'CZ',
    'República Democrática del Congo': 'CD',
    'República Dominicana': 'DO',
    Ruanda: 'RW',
    Rumanía: 'RO',
    'San Vicente y las Granadinas': 'VC',
    'Santa Lucía': 'LC',
    Senegal: 'SN',
    Serbia: 'RS',
    'Sierra Leona': 'SL',
    Siria: 'SY',
    Somalia: 'SO',
    'Sri Lanka': 'LK',
    Sudáfrica: 'ZA',
    Sudán: 'SD',
    'Sudán del Sur': 'SS',
    Suecia: 'SE',
    Suiza: 'CH',
    Surinam: 'SR',
    Tailandia: 'TH',
    Tanzania: 'TZ',
    Tayikistán: 'TJ',
    'Timor Oriental': 'TL',
    Togo: 'TG',
    Túnez: 'TN',
    Turkmenistán: 'TM',
    Tuvalu: 'TV',
    Ucrania: 'UA',
    Uganda: 'UG',
    Uruguay: 'UY',
    Uzbekistán: 'UZ',
    Venezuela: 'VE',
    Vietnam: 'VN',
    Yemen: 'YE',
    Yibuti: 'DJ',
    Zambia: 'ZM',
    Zimbabue: 'ZW',
    Palestina: 'PS',
    Macedonia: 'MK',
    'Corea del Sur': 'KR',
    'Corea del Norte': 'KP',
    'República del Congo': 'CG',
    Bélgica: 'BE',
    Bután: 'BT',
    Catar: 'QA',
  'Islas Marshall': 'MH',
  };
  ngOnInit() {
    this.cargarSvg();
    this.cargarPaises();
  }

  cargarPaises() {
    this.loading.set(true);

    this.paisesService.getPaises().subscribe({
      next: (data: any) => {
        this.paisesVisitados.set(data);

        this.loading.set(false);

        setTimeout(() => {
          this.pintarMapa();
        }, 0);
      },

      error: () => {
        this.loading.set(false);
      },
    });
  }

  agregarPais() {
    this.mensajeExito.set('');
    this.mensajeError.set('');
    this.loading.set(true);

    this.paisesService.agregarPais(this.paisSeleccionado).subscribe({
      next: () => {
        this.mensajeExito.set('País añadido correctamente');

        this.paisSeleccionado = '';

        this.cargarPaises();
      },

      error: (err) => {
        this.loading.set(false);

        this.mensajeError.set(err.error.mensaje);
      },
    });
  }

  eliminarPais(id: number) {
    this.mensajeExito.set('');
    this.mensajeError.set('');
    this.loading.set(true);

    this.paisesService.eliminarPais(id).subscribe({
      next: () => {
        this.mensajeExito.set('País eliminado correctamente');

        this.cargarPaises();

        setTimeout(() => {
          this.pintarMapa();
        }, 0);
      },
      error: () => {
        this.loading.set(false);
      },
    });
  }

  cargarSvg() {
    fetch('world.svg')
      .then((res) => res.text())
      .then((svg) => {
        this.svgContent = this.sanitizer.bypassSecurityTrustHtml(svg);

        setTimeout(() => {
          this.pintarMapa();
        }, 0);
      });
  }

  pintarMapa() {
    
    const paths = document.querySelectorAll('svg path, svg g');

    paths.forEach((el: any) => {
      el.setAttribute('fill', '#d9d9d9'); 
      el.setAttribute('stroke', '#999');
    });

    // 2. PINTAR países visitados
    this.paisesVisitados().forEach((p: any) => {
      const codigo = this.paisACodigo[p.pais];
      if (!codigo) return;

      const el = document.getElementById(codigo);

      if (el) {
        el.setAttribute('fill', '#4CAF50');
        el.setAttribute('stroke', '#fff');
        el.setAttribute('stroke-width', '0.5');
      }
    });
  }
}
