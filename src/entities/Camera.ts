import { Entity } from '@ecs'
import { Transform } from '@components'

export class Camera extends Entity {

    constructor(isMainCamera ? : boolean) {
        super()

        if (isMainCamera) this.tag = 'mainCamera'

        this.addComponent(new Transform())
    }
}