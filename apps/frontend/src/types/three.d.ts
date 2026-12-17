import * as THREE from 'three';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: any;
      planeGeometry: any;
      shaderMaterial: any;
      ambientLight: any;
      pointLight: any;
      directionalLight: any;
    }
  }
}
