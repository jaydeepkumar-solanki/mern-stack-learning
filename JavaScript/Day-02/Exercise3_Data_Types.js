let productName = "iphone 17";
const price = 79999;
const isAvailable = true;
let discount = null;
let images = [1,2,3,4];

const productDetails = {
    productName : productName,
    price: price,
    isAvailable: isAvailable,
    discount: discount,
    images: images
}

// Display Product Value and data type
console.log("Display Product Value and data type");

console.log(`ProductName: ${productName}`);
console.log(typeof(productName));

console.log(`Price: ${price}`);
console.log(typeof(price));

console.log(`Available: ${isAvailable}`);
console.log(typeof(isAvailable));

console.log(`Discount: ${discount}`);
console.log(typeof(discount));

console.log("images:");
images.map((img)=>{
    console.log(`Image: ${img}`);
})
console.log(Array.isArray(images));