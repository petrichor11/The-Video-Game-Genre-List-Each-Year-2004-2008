function CreateLine()
{
      var line = d3.select(".line");
      var lineWidth = line.node().clientWidth;
      var lineHeight = line.node().clientHeight;
      var padding = lineHeight/10;

          d3.csv('/data/video_games.csv', d3.autoType).then(data => {
            console.log(data);
        
        var arr = [];
        //var year = data.filter(d => +d.Year == 2004);
        var year = [2004, 2005, 2006, 2007, 2008];
        var genre = ["Action", "Sports", "Strategy", "RPG", "Racing", "Adventure", "Simulation"];

        var saleByGenre = [0,0,0,0,0,0,0];
            
        //Action, Sports, Strategy, Role-Playing (RPG), Racing / Drivig, Adventure, Simulation
		var Action = data.filter(d => d["Genres"].includes("Action"));
        var Sports = data.filter(d => d["Genres"].includes("Sports"));
        var Strategy = data.filter(d => d["Genres"].includes("Strategy"));
        var RPG = data.filter(d => d["Genres"].includes("Role-Playing (RPG)"));
        var Racing = data.filter(d => d["Genres"].includes("Racing / Drivig"));
        var Adventure = data.filter(d => d["Genres"].includes("Adventure"));
        var Simulation = data.filter(d => d["Genres"].includes("Simulation"));

        console.log(Action);
        console.log(Sports);

        var action04 = Action.filter(d => +d.Year == 2004);
        console.log(action04);

    //don't know how to read float from csv
    //    var data2 = action04.forEach(function(d) {
    //         d.Sales = +d.Sales;
    //         console.log(d.Sales);
    //     })


        for(var i = 0; i < year.length; i++)
            {
                var temp = Action.filter(d => +d.Year == year[i]);

                console.log(temp);
            }


        
        
            var test = [[1,1], [12,20], [24,36]];
            
            var svg = d3.select("svg"),
                margin = 300,
                width = svg.attr("width") - margin, 
                height = svg.attr("height") - margin
        
            var xScale = d3.scaleLinear().domain([0, 100]).range([0, width]),
                yScale = d3.scaleLinear().domain([0, 200]).range([height, 0]);
        
            var g = svg.append("g")
                    .attr("transform", "translate(" + 100 + "," + 100 + ")");
        
        
            svg.append('text')
               .attr('x', width/2 + 100)
               .attr('y', 100)
               .attr('text-anchor', 'middle')
               .style('font-family', 'Helvetica')
               .style('font-size', 20)
               .text('Sales By Genre');
        
            //X label
            svg.append('text')
                .attr('x', width/2 + 100)
                .attr('y', height - 15 + 150)
        
                .attr('text-anchor', 'middle')
                .style('font-family', 'Helvetica')
                .style('font-size', 12)
                .text('Year');
                
            //Y label
            svg.append('text')
                .attr('transform', 'translate(60,' + height + ')rotate(-90)')
        
                .attr('text-anchor', 'middle')
                .style('font-family', 'Helvetica')
                .style('font-size', 12)
                .text('Gross Sales');
        
            g.append("g")
             .attr("transform", "translate(0," + height + ")")
             .call(d3.axisBottom(xScale));
                
            g.append("g")
             .call(d3.axisLeft(yScale));
        
        
        
        
            svg.append('g')
                .selectAll("dot")
                .data(test)
                //.data()
                .enter()
                .append("circle")
                .attr("cx", function (d) { return xScale(d[0]); } )
                .attr("cy", function (d) { return yScale(d[1]); } )
                .attr("r", 3)
                .attr("transform", "translate(" + 100 + "," + 100 + ")")
                .style("fill", "#CC0000");
        
        
            var line = d3.line()
                         .x(function(d) { return xScale(d[0]); }) 
                         .y(function(d) { return yScale(d[1]); }) 
                         .curve(d3.curveMonotoneX)
                
            svg.append("path")
                .datum(test)
                //.datum() 
                .attr("class", "line") 
                .attr("transform", "translate(" + 100 + "," + 100 + ")")
                .attr("d", line)
                .style("fill", "none")
                .style("stroke", "#CC0000")
                .style("stroke-width", "2");
        
          });
}