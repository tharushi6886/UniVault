const mongoose = require("mongoose");

const dburl = "mongodb+srv://nethminin550:nethminin550@cluster1.xvbk8pn.mongodb.net/unifault?retryWrites=true&w=majority&appName=Cluster1";

// Meka den awashya na aluth Mongoose versions wala, eth thiyanawanam spelling hadanna
mongoose.set("strictQuery", true); 

const connection = async () => {
    try {
        await mongoose.connect(dburl);
        console.log("MongoDB Connected");
    } catch (e) {
        console.error(e.message);
        process.exit(1);
    }
};

module.exports = connection; // Meka hariyata danna