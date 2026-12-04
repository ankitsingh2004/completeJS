let n=101;
     rem =0;
     rev=0;
      temp=n;
    while(n>0){
        rem =n%10;
        // Palindrome syntax
        rev = (rev*10)+rem;
        // // Armstrong Logic 
        // rev+=(rem*rem*rem);
       n = Math.floor (n/10);
        
    }
    if(rev==temp){
       console.log("This is the Palindrome  Number ");

    }
    else {
        console.log("it is not Palindrome number");
    }