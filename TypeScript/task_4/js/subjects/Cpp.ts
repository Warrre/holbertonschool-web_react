import { Subjects } from './Subject';
import { Subjects as SubjectsTeacher } from './Teacher';

export namespace Subjects {
  // Declaration merging: extend Teacher with experienceTeachingC
  export interface Teacher extends SubjectsTeacher.Teacher {
    experienceTeachingC?: number;
  }

  export class Cpp extends Subject {
    getRequirements(): string {
      return 'Here is the list of requirements for Cpp';
    }

    getAvailableTeacher(): string {
      if (!this.teacher || !this.teacher.experienceTeachingC) {
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
