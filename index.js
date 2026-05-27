const threejsElement = document.querySelector(".threejs");
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
// Instantiate a loader
const loader = new GLTFLoader();

// Optional: Provide a DRACOLoader instance to decode compressed mesh data
// const dracoLoader = new DRACOLoader();
// dracoLoader.setDecoderPath( '/examples/jsm/libs/draco/' );
// loader.setDRACOLoader( dracoLoader );

var pcModel;
// Load a glTF resource
loader.load(
	// resource URL
	'assets/models/pc/gm_3178.glb',
	// called when the resource is loaded
	function ( gltf ) {
		pcModel = gltf.scene;
		scene.add( pcModel );

		pcModel.scale.x = .5;
		pcModel.scale.y = .5;
		pcModel.scale.z = .5;
		pcModel.rotation.y = 0.7;
		// pcModel.position.x = -30;
		// pcModel.position.z = 3;
		// pcModel.position.set(0, 0, 0);  // Center at origin (in front of camera)
		// pcModel.rotation.y = 0;  // Face the camera directly
		// pcModel.scale.set(1, 1, 1);
	},
	// called while loading is progressing
	function ( xhr ) {

		console.log( ( xhr.loaded / xhr.total * 100 ) + '% loaded' );

	},
	// called when loading has errors
	function ( error ) {

		console.log( 'An error happened' );

	}
);



// Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 50, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio( window.devicePixelRatio );

function sizeRenderer(){
    camera.aspect = window.innerWidth / window.innerHeight;
	renderer.setSize( window.innerWidth, window.innerHeight );
    camera.updateProjectionMatrix();
}
sizeRenderer();
renderer.setClearColor(0x000000, 0); // Set background transparent
threejsElement.appendChild( renderer.domElement );


// Resize on resize
window.addEventListener('resize', onWindowResize, false);
var resizeTimeout = {duration: 50};

function onWindowResize(){
    clearTimeout(resizeTimeout.timeout);
    resizeTimeout.timeout = setTimeout(function(){
        sizeRenderer();
    }, resizeTimeout.duration);
}



const controls = new OrbitControls( camera, renderer.domElement );
// Lights
const ambientLight = new THREE.AmbientLight( 0xbbbbbb );
scene.add( ambientLight );

const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(5, 10, 7.5);
scene.add(directionalLight);

// const pointLight = new THREE.PointLight( 0xffffff, 4, 40 );
// pointLight.position.set( 1, 2, 1 );
// scene.add( pointLight );

// const geometry = new THREE.BoxGeometry( 1, 1, 1 );
// const material = new THREE.MeshBasicMaterial( { color: 0x009999 } );
// const cube = new THREE.Mesh( geometry, material );
// scene.add( cube );

camera.position.x = 10;
camera.position.y = 10;
camera.position.z = 10;
// camera.position.set(-2, 0, 5); 
camera.lookAt(scene.position);

function animate() {
    camera.position.x += 0.01;
    camera.position.y += 0.01;
    camera.position.z += 0.01;
    renderer.render( scene, camera );
}

renderer.setAnimationLoop( animate );
