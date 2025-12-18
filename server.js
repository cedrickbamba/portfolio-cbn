// set up ======================================================================
var express = require('express');
var app = express(); 						// create our app w/ express
//var mongoose = require('mongoose'); 				// mongoose for mongodb
var port = process.env.PORT || 9000; 				// set the port
//var database = require('./config/database'); 			// load the database config
//var morgan = require('morgan');
var bodyParser = require('body-parser');
var methodOverride = require('method-override');
const cors = require("cors");

// configuration ===============================================================
app.use('/', express.static(__dirname)); 
app.use('/node_modules', express.static(__dirname + '/node_modules'));

app.use(bodyParser.urlencoded({'extended': 'true'})); // parse application/x-www-form-urlencoded
app.use(bodyParser.json()); // parse application/json
app.use(bodyParser.json({type: 'application/vnd.api+json'})); // parse application/vnd.api+json as json
app.use(methodOverride('X-HTTP-Method-Override')); // override with the X-HTTP-Method-Override header in the request
app.use(cors());
//const MongoClient = require('mongodb').MongoClient;
//const assert = require('assert');

// routes ======================================================================
require('./routes.js')(app);

app.listen(port);
console.log("CÉDRICK PROTFÓLIO APP listening on port " + port);

/*
// Connection URL
const url = database.remoteUrl;
// Use connect method to connect to the Server

MongoClient.connect(url, { useNewUrlParser: true, useUnifiedTopology: true }, function(err, client) {
  assert.equal(null, err);
  //client.close();
  db = client.db('sante');

  // listen (start app with node server.js) ======================================
	app.listen(port);
	console.log("FRETEFACIL App listening on port " + port);
});
*/