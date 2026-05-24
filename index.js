const images = [
  "https://images.unsplash.com/photo-1608889825205-eebdb9fc5806?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1624213111452-35e8d3d5cc18?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1588497859490-85d1c17db96d?q=80&w=1200&auto=format&fit=crop"
];



const image = document.getElementById('image');
const nextbtn = document.getElementById('nextbtn');
const previousbtn = document.getElementById('previousbtn');

let imagecnt = 0;
image.src = images[imagecnt]

function next(){
    imagecnt++;

    if (imagecnt>=images.length) {
        imagecnt=0;
    }

    image.src = images[imagecnt];
};

function previous(){
    imagecnt--;

    if(imagecnt<0){
        imagecnt=images.length-1
    }

    image.src = images[imagecnt]
}

