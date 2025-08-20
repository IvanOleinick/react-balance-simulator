import {withdraw,deposit} from "../features/account/balanceSlice.ts";
import {fethQuote} from "../features/api/quoteAction.ts";
import {useState} from "react";
import {useAppDispatch} from "../app/hooks.ts";

const Operation = () => {
    const [sum, setSum] = useState(0);
    const dispatch = useAppDispatch();

    return (
        <>
            <div className={'flex justify-center'}>
                <button
                    className={'bg-blue-500 hover:bg-blue-600 text-white font-bold  text-lg rounded-lg py-2 px-4'}
                    onClick={() => dispatch(withdraw(sum))}>Withdraw
                </button>
                <input
                    className={'text-center border rounded-lg text-white text-lg font-bold '}
                    type="number"
                    onChange={e => setSum(+e.target.value)}
                    value={sum}/>
                <button
                    className={'bg-blue-500 hover:bg-blue-600 text-white font-bold  text-lg rounded-lg py-2 px-4'}

                    onClick={() => dispatch(deposit(sum))}>Deposit
                </button>
            </div>
            <div className={'flex justify-center'}>
                <button
                    onClick={()=>dispatch(fethQuote())}
                    className={"bg-blue-300 hover:bg-blue-400 text-white font-bold  text-lg rounded-lg py-2 px-9 mt-1"}>Get
                    Quote
                </button>
            </div>
        </>

    );
};

export default Operation;