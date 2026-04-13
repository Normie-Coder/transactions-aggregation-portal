# TransactionsAggregationPortal

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.2.6.

# front-end

# Steps to install angular application

1. Ensure Docker is running in your system and you logged in to Docker hub 
2. docker pull cliffdocker86/angularaggregationapp:v1.0.1  
3  Use docker images to find image id of cliffdocker86/angularaggregationapp
3. run image to your specific port in this case 4200 with docker image id with following command: docker run -p 4200:4200 imageId
4. Go to http://localhost:4200/ to access front end [{username: Clifford, password: test}].
5. After successful login on you will lend on the transaction page. There are three groupings: users transaction list (which is scrollable), pie for transaction by gender and bar   chart for transaction per cities. I have added three filtering mechanism at the top of the page. a drop down for stats, multi select element for catogories and age restriction
6  Dropdown for stats is selection for total, average, count, min and max only one value can selected
7  there are 15 categories and you can scroll that select element. The page is created with all 15 elements selected
8  Age is restricted between 20 and 70. you can press enter on either input element (lower and upper limit) to filter.
9  you can also view all transaction history by going to transaction-history page.
