import { Subjects } from './Subject';
import { Subjects as SubjectsTeacher } from './Teacher';

export namespace Subjects {
  // Declaration merging: extend Teacher with experienceTeachingReact
  export interface Teacher extends SubjectsTeacher.Teacher {
    experienceTeachingReact?: number;
  }

  export class React extends Subject {
    getRequirements(): string {
      return 'Here is the list of requirements for React';
    }

    getAvailableTeacher(): string {
      if (!this.teacher || !this.teacher.experienceTeachingReact) {
        return 'No available teacher';
      }
      return `Available Teacher: ${this.teacher.firstName}`;
    }
  }
}
