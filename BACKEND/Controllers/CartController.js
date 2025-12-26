import userModel from "../Models/UserModel.js"

//add item into user cart

const addTOCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.userId);
        let cartData = await userData.cartData;

        if (!cartData[req.body.itemId]) {
            cartData[req.body.itemId] = 1;
        }
        else {
            cartData[req.body.itemId] += 1;
        }

        await userModel.findByIdAndUpdate(req.userId, { cartData });
        res.json({ success: true, message: "Added to Cart" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" });
    }
}

//remove item from user cart

const removeFromCart = async (req, res) => {
    try {
        let userData = await userModel.findById(req.userId);
        let cartData = await userData.cartData;

        if (cartData[req.body.itemId] > 0) {
            cartData[req.body.itemId] -= 1;
        }
        await userModel.findByIdAndUpdate(req.userId, { cartData });
        res.json({ success: true, message: "Removed from Cart" });
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error " });

    }
}

//fetch user cart data

// const getCart = async (req, res) => {
//     try {

//         let userData = await userModel.findById(req.itemId);
//         let cartData = await userData.cartData;
//         console.log(userData);
//         console.log(cartData)
//         res.json({ success: true, cartData})
//     } catch (error) {
//         console.log(error);
//         res.json({ success: false, message: "Error is coming" })
//     }
// }

const getCart = async (req, res) => {
    try {
        const userId = req.userId;

        const userData = await userModel.findById(userId);

        if (!userData) {
            return res.json({ success: false, message: "User not found" });
        }

        res.json({ success: true, cartData: userData.cartData });

    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error is coming" });
    }
}





export {
    addTOCart,
    removeFromCart,
    getCart
}