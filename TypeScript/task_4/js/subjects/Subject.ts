import { Subjects } from './Teacher';

export namespace Subjects {
  export class Subject {
    protected teacher: Teacher | undefined;

    setTeacher(teacher: Teacher): void {
      this.teacher = teacher;
    }
  }
}
