function drawBarChart(year,genre,num)
{

    var svg = d3.select(".bar"),
        //margin = 100,
        width = svg.node().clientWidth,
        height = svg.node().clientHeight,
        wPadding = width*.15
        hPadding = height*.15

    svg.selectAll("text").remove()    
    svg.append("text")
       //.attr("transform", "translate(100,0)")
       .attr("x", (width)/2)
       .attr("y", height/10)
       .attr("font-size", `${wPadding/4}px`)
        .attr('fill','grey')
       .text("Top "+num+" Video Games Ratings "+`(${year})`)
       .style("text-anchor", "middle");

    var xScale = d3.scaleBand().range([wPadding, width-wPadding]).padding(0.6),
        yScale = d3.scaleLinear().range([height-hPadding, hPadding]);

    svg.selectAll("g").remove()

    var g = svg.append("g").attr("x",width/2).attr("y",height/2);
               //.attr("transform", "translate(" + width/2 + "," + height/2 + ")");

    d3.csv("data/video_games.csv").then(data=> {
		

		 var selectionGroup=year;
		 var data_filter=data.filter(function(d){ return d.Year==selectionGroup&&d["Genres"].includes(genre)}).sort((a,b)=>d3.descending(a.ReviewScore,b.ReviewScore)).slice(0,num);
         console.log(data_filter)
        xScale.domain(data_filter.map(function(d) { 
		return d.Title; }));
		
        yScale.domain([0, d3.max(data_filter, function(d) { return d.ReviewScore; })]);

		 g.append("g")
         .attr("transform", "translate(0"+`,${height-hPadding})`)
         .call(d3.axisBottom(xScale).tickFormat(d=>{
            if(d.length > 15)
            {
               return d.substring(0,15).trim()+"...";
            }
            else
                return d;
        }))
         .selectAll("text")	
          .attr("font-size", `${hPadding/10}px`)
        .style("text-anchor", "end")
        .attr("dx", "-.8em")
        .attr("dy", "-.5em")
        .attr('fill','grey')
        .attr("transform", "rotate(-65)");

        g.append("g")
        .attr("transform", "translate("+wPadding+",0)")
         .call(d3.axisLeft(yScale).tickFormat(function(d){
             return d;
         })
         .ticks(20))
         .selectAll("text")
         .attr('fill','grey')
/*         .append("text")
         
         .attr("transform", "rotate(-90)")

         .attr("y", hPadding)
         //.attr("transform", "translate(0,"+height/2+")")
         .attr("dx","-15.5em")
         .attr("dy", "-6.5em")
         .attr("text-anchor", "end")
         .attr("fill", "black")
         .attr("font-size", `${hPadding/5}px`)
         .attr('fill','grey')
         .text("Rating")*/
;

         g.selectAll(".backbar")
         .data(data_filter)
         .enter().append("rect")
         .attr("class", "backbar")
         .attr("x", function(d) { return xScale(d.Title); })
         .attr("y", function(d) { return yScale(d.ReviewScore); })
         .attr("width", xScale.bandwidth())
         .attr("transform","translate("+wPadding*.05+",0)")
         .attr("id",(d,i)=>`back${i}`)
         .attr("fill","red")
         .attr("height", function(d) { return height-hPadding*1.05 - yScale(d.ReviewScore); })
         .on('click',function(d) {
                            CreateSlope(d.Title);
                        })
         .on('mouseover',function (d,i){
            d3.select(this)
               .classed('highlighted', true);
            d3.select('#front'+i)
                .classed('highlighted', true);
            d3.select('#text'+i)
                .style("visibility", "initial")
         })
         .on('mouseout',function (d,i){
            d3.select(this)
               .classed('highlighted', false);
            d3.select('#front'+i)
                .classed('highlighted', false);
            d3.select('#text'+i)
                .style("visibility", "hidden")
         });


         g.selectAll(".barText")
         .data(data_filter)
         .enter().append("text")
         .attr("id",(d,i)=>`text${i}`)
         .attr("x", function(d) { return xScale(d.Title); })
         .attr("y", function(d) { return yScale(d.ReviewScore)-hPadding/10; })
         .attr("class","barText")
         .attr("font-size", `${hPadding/6}px`)
         .attr("fill","grey")
         .attr("hidden","true")
         .style("visibility", "hidden")
         .text(d=>d.ReviewScore);

        g.selectAll(".bar")
         .data(data_filter)
         .enter().append("rect")
         .attr("class", "bar")
         .attr("x", function(d) { return xScale(d.Title); })
         .attr("y", function(d) { return yScale(d.ReviewScore); })
         .attr("id",(d,i)=>`front${i}`)
         .attr("width", xScale.bandwidth())
         .attr("height", function(d) { return height-hPadding*1.05 - yScale(d.ReviewScore); })
          .on('click',function(d) {
                            CreateSlope(d.Title);
                        })
         .on('mouseover',function (d,i){
            d3.select(this)
               .classed('highlighted', true);
            d3.select('#back'+i)
                .classed('highlighted', true);
            d3.select('#text'+i)
                .style("visibility", "initial")
         })
         .on('mouseout',function (d,i){
            d3.select(this)
               .classed('highlighted', false);
            d3.select('#back'+i)
                .classed('highlighted', false);
            d3.select('#text'+i)
                .style("visibility", "hidden")
         });


        
		

	var updateChart=function(data,selectionGroup)
	{
	xScale = d3.scaleBand().range([0, width]).padding(0.4),
        yScale = d3.scaleLinear().range([height, 0]);
	data_update=data.filter(function(d){ return  (d.Year ==selectionGroup)})
	
	 xScale.domain(data_update.map(function(d) { 
		return d.Title; }));
		
        yScale.domain([0, d3.max(data_update, function(d) { return d.ReviewScore; })]);
		
	var selection = d3.select("g")
        selection.selectAll("text").remove();
	
	g.append("g")
         .attr("transform", "translate(0," + height + ")")
         .call(d3.axisBottom(xScale))
         .selectAll("text")	
        .style("text-anchor", "end")
        .attr("dx", "-.8em")
        .attr("dy", "-.5em")
        .attr("transform", "rotate(-90)");
		
	g.append("g")
         .call(d3.axisLeft(yScale).tickFormat(function(d){
             return d;
         })
         .ticks(20))
         .append("text")
         .attr("transform", "rotate(-90)")
         .attr("y", 6)
         .attr("dy", "-5.1em")
         .attr("text-anchor", "end")
         .attr("stroke", "black")
         .text("Rating");
	
	g.selectAll(".bar")
         .data(data_update)
         .attr("class", "bar")
         .attr("x", function(d) { return xScale(d.Title); })
         .attr("y", function(d) { return yScale(d.ReviewScore); })
         .attr("width", xScale.bandwidth())
         .attr("height", function(d) { return height - yScale(d.ReviewScore); })
		.exit().remove();
	}
    // When the button is changed, run the updateChart function
    d3.select("#years").on("change", function(d) {
        // recover the option that has been chosen
        var selectionGroup=d3.select("#years").property("value");
		 d3.csv("video_games.csv", function(error, data) {
        if (error) {
            throw error;
        }});
        // run the updateChart function with this selected option
        updateChart(data,selectionGroup)
    })   
    });
}