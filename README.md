# React Balance Simulator

This React exercise uses a simulated balance to show how a state store works. The [store](src/redux/createStore.js) implements `getState`, `dispatch` and `subscribe` in plain JavaScript.

Start at zero, deposit 50 and withdraw 20. The balance becomes 30. Try withdrawing 40 and the [reducer](src/reducer/accountReducer.js) keeps the balance at 30. Use positive amounts for this exercise.

## Run locally

With Node.js 22.20 and npm, run these commands from the project root and open the local URL printed by Vite.

```sh
npm ci
npm run dev
```
