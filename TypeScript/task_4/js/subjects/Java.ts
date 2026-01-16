import { Subjects } from './Subject';
import { Subjects as SubjectsTeacher } from './Teacher';

export namespace Subjects {
  // Declaration merging: extend Teacher with experienceTeachingJava
  export interface Teacher extends SubjectsTeacher.Teacher {
    experienceTeachingJava?: number;
  }

  export class Java extends Subject {
    getRequirements(): string {
      return 'Here is the list of requirements for Java';
    }

    getAvailableTeacher(): string {
      if (!this.teacher || !this.teacher.experienceTeachingJava) {
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
