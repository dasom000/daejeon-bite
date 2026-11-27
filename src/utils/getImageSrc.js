//사진 주소 정하기
function getImageSrc(image){
    //직접 올릴 사진은 그대로, public 폴더 사진은 기본 경로를 붙여서 사용
    if (image.startsWith('data:')) return image
    return import.meta.env.BASE_URL + image
}

export default getImageSrc