Actividad 2: carga de API-productos
Objetivos de la actividad
Con esta actividad vas a conseguir desarrollar en Angular un sistema para consumir
elementos de una API de manera tradicional. Crearemos un sistema que nos permite
publicar a través de un pequeño formulario una serie nueva.
Se debe realizar un proyecto en Angular 18 o posterior para la conexión mediante
fetch a la API; debes usar la siguiente URL:
https://jsonblob.com/api/1313446273633935360
El sistema generado será una SPA, donde todos los componentes estén dentro de la
ruta principal.
Lista de tareas
1. Generar el proyecto en Angular 18 o posterior.
2. Instalar y configurar Bootstrap.
3. Modificación del App-component para que tenga una cabecera y un footer.
4. Desarrollar un elemento ProductService para comunicar e hidratar los datos de los
componentes y la API-REST.
5. Desarrollar un componente ProductsList en el que se listen todos los productos de
la API.
Desarrollo Web en Entorno Cliente (0612)
Actividades 2
6. Desarrollar un componente ProductCard en el que se muestre la información del
producto, desde este componente se debe de poder eliminar el producto de la
lista.
7. Desarrollar un componente ProductForm que contenga un formulario
ReactiveForm con validadores para dar de alta un nuevo producto; este producto
debe verse en la lista cuando se da de alta.
8. Desarrollar un componente ProductFilter que contenga un formulario de tipo
FormsTemplate en el que se puedan realizar filtros de los productos de la lista (por
nombre, categoría, precio y activo).
9. Implementar toda la funcionalidad necesaria en el service.
Se debe de usar Bootstrap para la maquetación. Se admiten y se evaluarán
mejoras sustanciales en el programa o en la complejidad. Se puede usar la siguiente
librería para la generación de UUIDs: https://www.uuidgenerator.net/dev-
corner/typescript
Extensión y formato
Se deberá entregar la práctica a través de tu perfil de GitHub, es decir, tendrás que ir
realizando la práctica y haciendo control de versiones con ella en GIT para finalmente
subir la práctica a tu repositorio de GitHub de forma pública y publicarás el enlace en
la zona de entrega del ejercicio.
De forma paralela, entregarás todos los archivos del proyecto, sin la carpeta
node_modules, en un zip en el área designada para la entrega de las prácticas en el
campus, junto con el enlace de GitHub mencionado antes.
Criterios de evaluación
Especifica los criterios con los que medir los resultados obtenidos por el estudiante
con la herramienta de la rúbrica.
