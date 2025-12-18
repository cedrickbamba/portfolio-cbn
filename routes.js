const multer = require('multer');
const storage = multer.diskStorage(
    {destination:(function(req, file, cb){
            cb(null, 'https://console.firebase.google.com/project/uber-clone-95037/storage/uber-clone-95037.appspot.com/files/');
        }),
    filename:(function(req, file, cb){

            cb(null, Date.now()+'-'+ file.originalname);
        })
    });
const upload = multer({storage});
const admin = require("firebase-admin");

var serviceAccount = require("./uber-clone-95037-firebase-adminsdk-wifnf-8b9acc2e58.json");
console.log(serviceAccount);
admin.initializeApp({
credential: admin.credential.cert(serviceAccount),
databaseURL: "https://uber-clone-95037-default-rtdb.firebaseio.com"
});

const db = admin.database();

module.exports = function (app) {

    // api ---------------------------------------------------------------------
    
    
    app.post('/api/create', async (req, res) =>{

        const data = req.body;
        console.log("Dados do Usuário ", data);
       
        const ref = await db.ref('contacts').push(data);
        
        res.json({
            success: true,
            message: `Mensagem Enviada Com Sucesso. ${req.body.nome_usuario}, em breve entremos em contato com você!`
            
          });
    });
    

    // application -------------------------------------------------------------
    app.get('/', function (req, res) {
        res.sendFile(__dirname + '/index.html'); // load the single view file (angular will handle the page changes on the front-end)
    });
};
