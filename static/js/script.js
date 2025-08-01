//Grafica lineal 
const xValues = [];
  const yValues = [];
  const myChart9 = new Chart(
    document.getElementById('myChart9'),{
      type: "line",
      data: {
        labels: xValues,
        datasets: [{
          label: 'Altitud',
          fill: false,
          lineTension: 0,
          backgroundColor: "black",
          borderColor: "white",
          data: yValues
        }]
      },
      options: {
        legend: {display: true},
        scales: {
          x: {
              title: {
                  display: true, // Muestra el título del eje X
                  text: 'FRAME', // Texto del eje X
                  font: {
                      size: 16
                  },
                  color: 'white'
              },
              ticks: {
                color: 'white' 
              } 
          },
          y: {
              title: {
                  display: true, // Muestra el título del eje Y
                  text: 'ALTITUD MSM', // Texto del eje Y
                  font: {
                      size: 16
                  },
                  color: 'white'
              },
              ticks: {
                color: 'white' 
              }
          }
        }

      }
    }
  );

const ctx = document.getElementById('myChart').getContext('2d');
const gradientSegment = ctx.createLinearGradient(0 ,0, 700, 0);
gradientSegment.addColorStop(0, '#E6E6FA');
gradientSegment.addColorStop(0.1, '#B886F4');
gradientSegment.addColorStop(0.5,'#800080');
gradientSegment.addColorStop(1, '#4B0082');

function createData(labels,label,datax, total, circumference, rotation){
  const data = {
    labels: labels,
    datasets: [{
      label: label,
      data: [datax, total-datax],
      backgroundColor: [
        gradientSegment,
        'rgba(0, 0, 0, 0.2)'
      ],
      borderColor: [
        gradientSegment,
        'rgba(0, 0, 0, 0.2)'
      ],
      borderWidth: 1,
      cutout: '85%',
      circumference: circumference,
      rotation: rotation
    }]
  };
  return data;
}
const data1 = createData(['Linear Speed', 'Empty'],'Speedometer',40,100, 180, 270);
const data2 = createData(['Angular Speed', 'Empty'],'Speedometer',90,100, 180, 270);
const data3 = createData(['Linear Acceleration', 'Empty'],'Accelerometer',60,100, 180, 270);
const data4 = createData(['Angular Acceleration', 'Empty'],'Accelerometer',80,100, 180, 270);
const data5 = createData(['Temperature', 'Empty'],'Termometer',30,100, 360, 180);
const data6 = createData(['Humity', 'Empty'],'Humity',40, 100, 360, 180);
const data7 = createData(['Pressure', 'Empty'],'Barometer',0,3000, 360, 180);
const data8 = createData(['CO2 Concentration', 'Empty'],'CO2',40,100, 360, 180);
  //gaugeChartText plugin block
  function contarCifras(numero){
    return numero.toString().length;
  }
  const gaugeChartText= {
    id: 'gaugeChartText',
    afterDatasetsDraw(chart, args, pluginOptions){
        const {ctx, data, chartArea: {top,bottom, left, right, width, height},scales:{r}}=chart;
        ctx.save();
        const xCoor = chart.getDatasetMeta(0).data[0].x;
        const yCoor = chart.getDatasetMeta(0).data[0].y;
        const score = data.datasets[0].data[0];

        let x_aux;
        let y_aux;
        let size_aux = 40;
        
        if (contarCifras(score)==1){
          x_aux = 15;
        }else if(contarCifras(score)==2){
          x_aux = 25;
        }else if(contarCifras(score)==3){
          x_aux = 35;
        }else if(contarCifras(score)==4){
          x_aux = 45;
        }else if(contarCifras(score)==5){
          x_aux = 55;
        }

        let rating;
        if (score <= 10){rating = 'LOW'}
        if(score>10 && score<=30){rating = 'MID'}
        if(score>30 && score<=50){rating = 'REG'}
        if(score>50){rating = 'HIGH'}
        function textLabel(text,x, y, fontSize, baseLine, textAlign){
            ctx.font = `${fontSize}px sans-serif`;
            ctx.fillStyle = 'white';
            ctx.textBaseLine = textAlign;
            ctx.fillText(text, x, y);
        }

        textLabel('0', left, yCoor+15,15,'bottom','left');
        textLabel('100', right-25, yCoor+15,15,'top','right');
        textLabel(score,xCoor-x_aux, yCoor,size_aux,'bottom','center')
        textLabel(rating,xCoor-20, yCoor-50,15,'bottom','center')

    }
  }

  const gaugeChartText2= {
    id: 'gaugeChartText2',
    afterDatasetsDraw(chart, args, pluginOptions){
        const {ctx, data, chartArea: {top,bottom, left, right, width, height},scales:{r}}=chart;
        ctx.save();
        const xCoor = chart.getDatasetMeta(0).data[0].x;
        const yCoor = chart.getDatasetMeta(0).data[0].y;
        const score = data.datasets[0].data[0];
        let x_aux;
        let y_aux = 15;
        let size_aux = 20;
        
        if (contarCifras(score) == 1){
          x_aux = 5;
        }else if(contarCifras(score) == 2){
          x_aux = 10;
        }else if(contarCifras(score) == 3){
          x_aux = 25;
        }else if(contarCifras(score) == 4){
          x_aux = 20;
        }else if(contarCifras(score) == 5){
          x_aux = 40;
        }
      
        let rating;
        if (score <= 10){rating = 'LOW'}
        if(score>10 && score<=30){rating = 'MID'}
        if(score>30 && score<=50){rating = 'REG'}
        if(score>50){rating = 'HIGH'}
        function textLabel(text,x, y, fontSize, baseLine, textAlign){
            ctx.font = `${fontSize}px sans-serif`;
            ctx.fillStyle = 'white';
            ctx.textBaseLine = textAlign;
            ctx.fillText(text, x, y);
        }

        textLabel(score,xCoor-x_aux, yCoor+y_aux,size_aux,'bottom','center')
        textLabel(rating,xCoor-15, yCoor-15,15,'bottom','center')
    }
  }

  // config 
  function config(data, gaugeChartText){
    const config = {
      type: 'doughnut',
      data,
      options: {
          aspectRatio: 1.5,
          plugins:{
              legend:{
                  display:false
              },
              tooltip:{
                  enabled: false
              }
          },
          responsive: true,
          animation: {
            animateRotate: true,
            animateScale: true
          }
      },
      plugins: [gaugeChartText]
    };
    return config;
  }

  // render init block
  const myChart = new Chart(
    document.getElementById('myChart'),
    config(data1, gaugeChartText)
  );
  const myChart2 = new Chart(
    document.getElementById('myChart2'),
    config(data2, gaugeChartText)
  );
  const myChart3 = new Chart(
    document.getElementById('myChart3'),
    config(data3, gaugeChartText)
  );
  const myChart4 = new Chart(
    document.getElementById('myChart4'),
    config(data4, gaugeChartText)
  );
  const myChart5 = new Chart(
    document.getElementById('myChart5'),
    config(data5, gaugeChartText2)
  );
  const myChart6 = new Chart(
    document.getElementById('myChart6'),
    config(data6, gaugeChartText2)
  );
  const myChart7 = new Chart(
    document.getElementById('myChart7'),
    config(data7, gaugeChartText2)
  );
  const myChart8 = new Chart(
    document.getElementById('myChart8'),
    config(data8, gaugeChartText2)
  );
  /*function addData(chart){
    console.log("Entra al bucle");
    const now = new Date().toLocaleTimeString();
    const newData = Math.floor(Math.random() * 100); // Simulación de datos aleatorios
    if(chart.data.labels.length>20){
      chart.data.labels.shift();
      chart.data.datasets[0].data.shift();
    }
    chart.data.labels.push(now);
    chart.data.datasets[0].data.push(newData);
    chart.update();
    
  }*/
  function addData(chart, data){
    const now = new Date().toLocaleTimeString();
    if(chart.data.labels.length>20){
      chart.data.labels.shift();
      chart.data.datasets[0].data.shift();
    }
    chart.data.labels.push(now);
    chart.data.datasets[0].data.push(data);
    chart.update();
  }
  function addData2(chart,data,total){
    //chart.data.datasets[0].data.shift();
    //chart.update();
    chart.data.datasets[0].data=[data, total - data];
    chart.update();
  }
//Simulación de arrivo de datos 

function loop() {
   totalP = 3000;
   totalT = 100;
   totalV = 200;
   dataT = Math.floor(Math.random()*(totalT-0+1)+0); 
   dataP = Math.floor(Math.random()*(totalP-1000+1)+1000);
   dataH = Math.floor(Math.random()* 100);
   dataVL = Math.floor(Math.random()*(totalV-0+1)+0);
   dataVA = Math.floor(Math.random()*(totalV-0+1)+0); 
   dataAL = Math.floor(Math.random()*(totalV-0+1)+0);
   dataAA = Math.floor(Math.random()*(totalV-0+1)+0);
   addData2(myChart7,dataP,totalP);
   addData2(myChart5,dataT,totalT);
   addData2(myChart,dataVL,totalV);
   addData2(myChart2,dataVA,totalV);
   addData2(myChart3,dataAL,totalV);
   addData2(myChart4,dataAA,totalV);
   addData(myChart9,dataH);

  fetch('/',{
    method: 'POST',
    headers:{
        'Content-Type':'application/json'
    },
    body: JSON.stringify({
        temperature: dataT,
        pressure: dataP,
        altitud: dataH,
        speed_l: dataVL,
        speed_a: dataVA,
        acceleration_l: dataAL,
        acceleration_a: dataAA
    })
  });



   setTimeout(loop, 1000); // Espera 1 segundo antes de la siguiente ejecución
}
//loop();  
//Boton de conexión 
document.getElementById('connect').addEventListener('click', async()=>{
  try{
    const port = await navigator.serial.requestPort();
    await port.open({baudRate:115200});
    const reader = port.readable.getReader();
    //const output = document.getElementById('output');
    let trama = "";
    const totalP = 3000;
    const totalT = 100;
    const totalV = 100;
    //const totalC02 = 1000;
    while(true){
      const {value, done} = await reader.read();
      if(done){
        break;
      }
      const car = new TextDecoder().decode(value);
      trama  += car;
      if(trama.includes('<') && trama.includes('>')){
        trama = trama.replace(/</g,"");
        trama = trama.replace(/>/g,"");
        console.log(trama);
        let variables = trama.split(",");
        addData2(myChart,parseInt(variables[3]),totalV);
        addData2(myChart2,parseInt(variables[4]),totalV);
        addData2(myChart3,parseInt(variables[5]),totalV);
        addData2(myChart4,parseInt(variables[6]),totalV);
        addData2(myChart5,parseInt(variables[0]),totalT);
        addData2(myChart7,parseFloat(variables[1]), totalP);
        addData2(myChart8, parseInt(variables[7]), totalP);
        addData(myChart9,parseFloat(variables[2]));
        fetch('/',{
            method: 'POST',
            headers:{
                'Content-Type':'application/json'
            },
            body: JSON.stringify({
                temperature: variables[0],
                pressure: variables[1],
                altitud: variables[2],
                speed_l: variables[3],
                speed_a: variables[4],
                acceleration_l: variables[5],
                acceleration_a: variables[6], 
                co2_con: variables[7]
            })
        });
        trama = "";
      }
    }

  }catch(error){
    console.error('Error al abrir el puerto serial:', error);
  }
});
  
  



  // Instantly assign Chart.js version
  //const chartVersion = document.getElementById('chartVersion');
  //chartVersion.innerText = Chart.version;