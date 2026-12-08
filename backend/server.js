
import app from "./app.js";
import Connectdb from "./db/Connectdb.js";


    app.listen(9000, () => {
        console.log(`Server running on port 9000`);
        Connectdb();
    });


