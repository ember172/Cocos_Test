import { _decorator, Component, Node } from 'cc';
import { myEventTarget, UIChangeEvent } from './UI_Coin';
const { ccclass, property } = _decorator;

@ccclass('Player')
export class Player extends Component {

    protected start(): void {
        this.onCollisionWithCoin();
        UIChangeEvent.emit("UI_Change");
    }
    // 假设这个函数会在玩家碰到金币时触发
    onCollisionWithCoin() {
        let coinValue = 10; // 这个金币价值 10 块钱

        // 开始广播！
        // 参数1: 频道名字 (必须跟接收者监听的名字 'Coin_Picked' 绝对一致)
        // 参数2开始: 你想传递过去的数据 (包裹)
        myEventTarget.emit('Coin_Picked', coinValue);
        
        console.log("玩家：我发出了吃金币的广播！");
    }
}


