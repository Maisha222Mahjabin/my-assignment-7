 - What is JSX, and why is it used?
   JSX (JavaScript XML) is a syntax extension that lets you write HTML-like code directly inside JavaScript.
   It makes your UI structure visual and easier to read. React transforms JSX into standard JavaScript objects that describe the DOM.
   
 - What is the difference between State and Props?
   Props are like arguments passed to a function. The component receiving them can't change them; it just uses them to decide what to          show.
   State is like a variable declared inside a function. The component "owns" this data and can change it (using useState) whenever a user      clicks a button or types in an input.
   
 - What is the useState hook, and how does it work?
   useState is a built-in function that lets functional components "remember" data between renders.
   It returns an array with two values: the current state and a function to update it.
   Example: const [count, setCount] = useState(0);
   Trigger: When you call the updater function, React re-renders the component to show the new data.
   
 - How can you share state between components in React?
   Lifting State Up: Move the state to the closest common parent and pass it down via props.
   Context API: A way to "teleport" data to many components without passing props through every level.
   State Management Libraries: Using tools like Zustand or Redux for complex, global data.
   
 - How is event handling done in React?
   React handles events very similarly to HTML, but with two key differences:
   CamelCase: Use onClick instead of onclick.
   Pass a Function: You pass the actual function as the handler, not a string.



