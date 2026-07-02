import { _decorator, Component, Node, EventTarget } from 'cc';
const { ccclass, property } = _decorator;

export const myEventTarget = new EventTarget();

export const UIChangeEvent = new EventTarget();

@ccclass('UI_Coin')
export class UI_Coin extends Component {

    // 【新手必记坑点】：监听和取消监听，最好写在 onEnable 和 onDisable 里！
    onEnable() {
        // 开始监听！
        // 参数1: 频道名字 (字符串，自己随便起，两边对上就行)
        // 参数2: 听到广播后要执行的函数
        // 参数3: this (代表在当前这个脚本里执行)
        myEventTarget.on('Coin_Picked', this.updateCoinText, this);

        UIChangeEvent.on('UI_Change',()=>{
            console.log("ui被改变了");
        },this)
    }

    onDisable() {
        // ⚠️ 极其重要：关掉收音机！
        // 如果节点被销毁或隐藏，必须取消监听，否则会导致内存泄漏或者报错！
        // 参数必须跟上面 on() 里的参数【一模一样】
        myEventTarget.off('Coin_Picked', this.updateCoinText, this);
        UIChangeEvent.off('UI_Change',()=>{
            console.log("ui被改变了");
        },this)
    }

    // 听到广播后实际执行的操作
    updateCoinText(amount: number) {
        console.log(`UI收到消息啦：玩家吃到了 ${amount} 个金币！`);
        
        // 这里可以写更新 Label 文本的代码...
    }
}


