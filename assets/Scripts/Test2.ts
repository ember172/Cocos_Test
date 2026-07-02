import { _decorator, Animation, Component, debug, director, find, instantiate, Node, Quat, Sprite, Vec3 } from 'cc';
import { Test } from './Test';
const { ccclass, property } = _decorator;

@ccclass('Test2')
export class Test2 extends Component {

    @property({ type: Test })
    public test: Node = null; // 拖拽进入的节点

    

    @property({type:Node})
    private target: Node = null;

    start() {
        // let targetjiaoben = this.test.getComponent(Test);
        // console.log("当前脚本的类名是"+this.test.name);

        // let red = this.node.getChildByName("SpriteSplash");
        // let redclass = red.getComponent(Sprite);
        // // redclass.enabled = false;
        // console.log(redclass.color);

        // // red.active = false;
        // // 按照 X, Y, Z 轴旋转指定的角度（度数）
        // red.setRotationFromEuler(0,0, 45);
        // // red.setRotation(Quat.fromEuler(new Quat(), 0, 0, 45));

        // // red.setScale(2,2,0);
        // // this.enabled = false;

        // let node = new Node('新节点');
        // node.setParent(this.node)
        // node.setPosition(50,50,0)
        // node.addComponent(Sprite);

        let nodetest = instantiate(this.target)
        // 1. 🌟 修复：通过全局查找找到 Canvas 节点 
        let canvasNode = find('Canvas');
        if (canvasNode) {
            // 2. 挂载到 Canvas 之下
            canvasNode.addChild(nodetest);
            // 3. 设置在屏幕中心的坐标
            nodetest.setPosition(0,-50,0);
        } else {
            console.warn("场景中没有找到 Canvas 节点！");
        }
        

        // setTimeout(() => {
        //     nodetest.destroy();
        // }, 2000);

        console.log(this.node.isValid)

        // this.schedule(()=>{
        //     console.log("计时器间隔2s，执行3次");
        // },2,2)

        // this.scheduleOnce(()=>{
        //     console.log("延时计时器间隔5s，执行1次");
        // },5)

        let buff = this.node.addComponent(Animation);
        this.scheduleOnce(()=>{
            buff.destroy();
        },2)
        
        this.scheduleOnce(()=>{
            director.loadScene("scene2");
        },5)
        
    }

    update(deltaTime: number) {
        
    }
}


