import { _decorator, Component, Node, Sprite, Vec3 } from 'cc';
import { Test2 } from './Test2';
const { ccclass, property } = _decorator;

@ccclass('Test')
export class Test extends Component {
    @property({displayName:"物体移动速度"})
    speed: number = 200;  // 移动速度（像素/秒）

    @property({ type: Node })
    targetNode: Node = null;  // 拖入目标节点


    @property({
        type: Number,
        displayName: "掉落概率",
        min: 0,             // 最小值 0
        max: 1,             // 最大值 1
        step: 0.02,          // 每次拖动改变 0.1
        slide: true,        // 在面板上变成一个滑动条，非常直观！
        tooltip: "物品掉落的概率，0表示不掉落，1表示必定掉落"
    })
    public dropRate: number = 0.5;

    isVip: boolean = true;
    @property({
        displayName: "VIP 专属称号",
        visible: true
    })
    public vipTitle: string = "尊贵会员";
    
    name1:string = "小红";

    start() {
        if (!this.targetNode) {
            this.targetNode = this.node;  // 默认为挂载的节点
        }
        
        // var mynode = this.node;
        // mynode.setPosition(new Vec3(10,10,0));
    }

    update(deltaTime: number) {
        // 沿 X 轴正方向移动
        // this.targetNode.translate(new Vec3(this.speed * deltaTime, 0, 0), Node.NodeSpace.LOCAL);
    }

    protected onEnable(): void {

    }
    protected onDisable(): void {

    }
    protected lateUpdate(dt: number): void {

    }
    protected onDestroy(): void {

    }
    protected onLoad(): void {

    }

}



