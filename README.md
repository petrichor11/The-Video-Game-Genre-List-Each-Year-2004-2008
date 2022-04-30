# The Video Game Genre List Each Year 2004-2008
### Engineered and Designed By : 
##### Chance Engstrom, Jonathan Lewis, Liang Wang, Sebastian Chengattu
#
## Overview
![finalResult](images/thumbnail.png)
### Summary : 

      The purpose of this project is to look at video game analytics based on each genre. 
      The data set will be broken down by genre, release year, sales, rating and the console
      it was released on. We will be building a visual analytic dashboard to showcase the 
      different aspects of our data. This will be done using bar charts, pie charts, line 
      charts and a parallel coordinates chart. A Pie chart will be used to represent the number 
      of games in each genre released on that console that year, from here each bubble can be
      clicked on to get a pie chart breakdown of the number of games in each genre that was
      released that year. Clicking on each section of the pie chart shows you a bar chart breakdown
      of the ratings of each of the games released in that genre that year, in addition a line chart
      showing the sales of the games in that specific genre over all of the years will be created.  

#
## Data Description
### Describe your data in terms of domain-specific and abstract language.
     Our data will show the properties of various video games, this properties are data such as ratings, sales, playtimes, ect.
#### What type of dataset is it? What is its scale and cardinality?
      This is a video game data set spanning from 2004 to 2008, which includes various games from various consoles. 
      These consoles include: Nintendo DS, Sony PSP, Xbox 360, PlayStation 3, Nintendo Wii.
      Not all of these console appear in the dataset each year however.

DataPreProccessed : Yes
Orginal : https://corgis-edu.github.io/corgis/datasets/csv/video_games/video_games.csv  
URL : https://github.com/asu-cse494-s2022/Project-Sebastian-Liang-Jonathan-Chance/blob/d7c32af0e951ab44d23c6194139bceb49b9a55a7/data/video_games.csv

### What Was Changed : 
      To get certain data to be presented it caused a bit of errors when calling some of the section in the csv files where some of the titles headers had 
      multiple dots which caused for error. We simply renames these columns.

#
## Goals And Tasks 
      Our main goal was to display the information and let the user explore the dataset. 
      They can see for themselves the contrast between different genres, different years and different top games.


#
## Idioms 
We have engineered 4 Graphs to display our game list we extract information from the CSV files that was given from the corgis website having the Pie chart 
be our main unquie chart where the sizing of the graph can help visualize what system had more games to each console. In order for the pie chart to be 
accessed the user will first select what year they want to display. By clicking the section of the Pie Chart we are able to link and display the other two 
graphs which will be the line chart and the bar chart. The line chart allows the user to see the sales of that given system and genre selection. With the 
bar chart will show each game within that console selected and its reviewing score the interaction will show that a number of the score will be 
presented.By clicking on each section of the bar chart the parallel coordinates chart will display. This chart is where all the playtimes of that specific 
game will be presented. Mousing over a bar in the playtimes chart will show the column title. There was not much of an algorithm that was needed in order to support our idiom but was just on mouse click events that call functions to build each chart.

Include screenshots detailing  the idioms in this section, to help the reader understand what you have done.
![StepResult](images/Stepone.png)
![StepResult2](images/Steptwo.png)
![StepResult3](images/Stepthree.png)
![StepResult4](images/Stepfour.png)
![StepResult5](images/Stepfive.png)
![StepResult6](images/Stepsix.png)
#
## Reflections 
When looking from our project propsal to how our final product came to be there were alot of trial error that was brought up where the team was able to see 
the capabilities to limitations that the were faced. Realistically the propsal was not to far fetched as we tried to disect all the information that made sense for each graph to work and ofcourse with the meeting with the professor helped shaped our project to where it is now. Making sure that our teammates had a similar layout structure for the graphs made it very easy for integration portion. Overall our team worked very efficiently in making sure each delieverable was set. 
#
## Team WorkLoad

      Project Proposalpresentation -  March 15th 2022 
      Wrangling data - Mar 20, 2022 -  Chance 
      Create bubble chart - March 20th - Jonathan 
      Create year widget - March 20th -  Jonathan 
      Create line chart - Mar 22, 2022 - Liang 
      Create bar chart - Mar 24, 2022 - Sebastian 
      Create pie chart - Mar 26, 2022 - Chance
      Tooltip Feature - Mar 30, 2022 - Liang  
      Link bubble chart to pie chart - Mar 30, 2022 - Jonathan
      Link bubble chart to line chart - April 1, 2022 -  Chance 
      Link pie chart to bar chart - Apr 4, 2022 - Sebastian 
      Work in progress on github April 11th 2022 
      Project Write up and final codebase April 24-29th 2022 - Sebastian 
      Teammate evaluation April 29 2022 




