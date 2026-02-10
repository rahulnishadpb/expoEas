import { useEffect, useState } from 'react';

const TO_RADIANS = Math.PI / 180

function canvasPreview(
	image,
	canvas,
	crop,
	scale = 1,
	rotate = 0,
) {
	const ctx = canvas.getContext('2d')

	if (!ctx) {
		throw new Error('No 2d context')
	}

	// const pixelRatio = window.devicePixelRatio;
    const scaleX = image.naturalWidth / image.width;
    const scaleY = image.naturalHeight / image.height;

    canvas.width = crop.width * scaleX;
    canvas.height = crop.height * scaleY;
    ctx.imageSmoothingQuality = 'high';
	
	ctx.drawImage(
		image,
		crop.x * scaleX,
      	crop.y * scaleY,
		crop.width * scaleX,
		crop.height * scaleY,
		0,
		0,
		crop.width * scaleX,
		crop.height * scaleY
	  );

	ctx.restore()
}


export function useCroppedBlob(image, crop) {
	const [blob, setBlob] = useState(null);

	useEffect(
		() => {
			if (
				crop?.width &&
				crop?.height &&
				image
			) {
				console.log('useCroppedBlob->useEffect', image, crop);
				const canvas = document.createElement('canvas');
				canvasPreview(image, canvas, crop);
				canvas.toBlob(
					(blob) => {
						if (!blob) {
							console.error('No blob');
							return;
						}
						setBlob(blob);
					}
				);
			}
		},
		[image, crop]
	);

	return blob;
}
