from flask import Flask, request, jsonify, render_template
from flask_sqlalchemy import SQLAlchemy
import datetime

app = Flask(__name__)
#En esta parte va lo de la base de datos 
app.config['SQLALCHEMY_DATABASE_URI']='mysql://root:root123@localhost/estacion_peu'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS']=False
db = SQLAlchemy(app)

class Registro(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    temperature = db.Column(db.Integer)
    pressure = db.Column(db.Integer)
    altitud = db.Column(db.Integer)
    speed_l = db.Column(db.Integer)
    speed_a = db.Column(db.Integer)
    acceleration_l = db.Column(db.Integer)
    acceleration_a = db.Column(db.Integer)
    co2_con = db.Column(db.Integer)
    fecha = db.Column(db.DateTime, default=datetime.datetime.utcnow)


@app.route('/')
def index():
    return render_template('graficas.html')

@app.route('/', methods=['POST'])
def guardar_datos():
    data = request.get_json()
    nuevo_dato = Registro(
        temperature=data['temperature'],
        pressure=data['pressure'],
        altitud=data['altitud'],
        speed_l=data['speed_l'],
        speed_a=data['speed_a'],
        acceleration_l=data['acceleration_l'],
        acceleration_a=data['acceleration_a'],
        co2_con = data['co2_con']
    )
    db.session.add(nuevo_dato)
    db.session.commit()
    #print = data['mensaje']s
    return jsonify({'status': 'success'}) 

@app.route('/registros',methods=['GET'])
def obtener_datos():
    datos = Registro.query.all()
    return jsonify([{'id': dato.id, 'trama':dato.trama, 'fecha':dato.fecha}for dato in datos])

if __name__ == '__main__':
    app.run(debug=True)