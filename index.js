// Same comment command [ CTRL + / ]


const dateElement = document.getElementById('date')
console.log(dateElement);


let currentDate = new Date();
console.log(currentDate);

let dateOptions = { year: 'numeric', 
                    month: 'long', 
                    day: 'numeric'
                }

dateElement.innerHTML = currentDate.toLocaleDateString("en-US", dateOptions);



// Chart Data
const url = 'https://twitter-trends5.p.rapidapi.com/twitter/request.php';
const options = {
	method: 'POST',
	headers: {
		'x-rapidapi-key': 'fe4a3fd5abmshdee332a7f0252d6p14cbd4jsn47eef7909d01',
		'x-rapidapi-host': 'twitter-trends5.p.rapidapi.com',
		'Content-Type': 'application/x-www-form-urlencoded'
	},
	body: new URLSearchParams({woeid: 23424934})
};

// fetch method is used to send a req to given API
fetch(url, options).then(res => res.json()).then(data => {
    console.log(data.trends);

    let graphData = data.trends.slice(0,10);

    let topics = graphData.map(data => data.name);
    let volume = [
        384210, 12450, 952100, 67300, 741800, 215900, 53120, 889400, 142000, 8950
    ];
    console.log(topics, volume);



    const myChart = document.getElementById('myChart')
    let barChart = 
        new Chart(myChart, {
            type: 'bar',
            data: {
                labels: topics,    
                datasets: [{
                    label: '# of X Tweets',
                    data: volume,            
                    borderWidth: 1.5,
                    backgroundColor: [
                            'rgba(255, 99, 132, 0.2)',
                            'rgba(255, 159, 64, 0.2)',
                            'rgba(255, 205, 86, 0.2)',
                            'rgba(75, 192, 192, 0.2)',
                            'rgba(54, 162, 235, 0.2)',
                            'rgba(153, 102, 255, 0.2)',
                            'rgba(201, 203, 207, 0.2)'
                        ],
                        borderColor: [
                            'rgb(255, 99, 132)',
                            'rgb(255, 159, 64)',
                            'rgb(255, 205, 86)',
                            'rgb(75, 192, 192)',
                            'rgb(54, 162, 235)',
                            'rgb(153, 102, 255)',
                            'rgb(201, 203, 207)'
                        ],
                        hoverBackgroundColor: [
                            'rgb(255, 99, 132)',
                            'rgb(255, 159, 64)',
                            'rgb(255, 205, 86)',
                            'rgb(75, 192, 192)',
                            'rgb(54, 162, 235)',
                            'rgb(153, 102, 255)',
                            'rgb(201, 203, 207)'
                        ]
                }]
            },
            options: {
                indexAxis: 'y', // Use 'x' for vertical bars or 'y' for horizontal bars
            scales: {
                y: {
                    beginAtZero: true
                }
            }
            }
        });


})
// EOL


// Dummy data to be used for the demonstration
// let myPost = {
//     name: "Lee Sung Kyung",
//     queryUrl: "search?q=%22Lee+Sung+Kyung%22",
//     volume: 31799,
//     followers: 3895734
// };

// console.log(myPost);
// console.log(myPost.name);
// console.log(myPost.queryUrl);
// console.log(myPost.volume);
// console.log(myPost.followers);

// Array of Objects
// Printing
    // console.log(graphData[0]);
    // console.log(graphData[1]);

    // console.log(graphData[0].name);
    // console.log(graphData[0].queryUrl);
    // console.log(graphData[0].volume);

    // console.log(graphData[1].name);
    // console.log(graphData[1].queryUrl);
    // console.log(graphData[1].volume);















