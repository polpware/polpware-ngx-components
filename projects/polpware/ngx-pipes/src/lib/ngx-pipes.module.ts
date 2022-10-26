import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UnrollArrayPipe } from "./pipes/unroll-array.pipe";
import { SegmentsPipe } from "./pipes/segments.pipe";
import { ShortenFullpathPipe } from "./pipes/fullpath.pipe";
import { FileSizePipe } from "./pipes/file-size.pipe";
import { UnzipObjectPipe } from "./pipes/unzip-object.pipe";
import { ParentDirPipe } from "./pipes/parent-dir.pipe";
import { SafeDomPipe } from './pipes/safe-dom.pipe';
import { TrimEndPipe } from './pipes/trim-end.pipe';
import { TrimStartPipe } from './pipes/trim-start.pipe';


@NgModule({
    declarations: [
        UnrollArrayPipe,
        SegmentsPipe,
        ShortenFullpathPipe,
        FileSizePipe,
        UnzipObjectPipe,
        ParentDirPipe,
        SafeDomPipe,
        TrimEndPipe,
        TrimStartPipe
    ],
    imports: [
        CommonModule
    ],
    exports: [
        UnrollArrayPipe,
        SegmentsPipe,
        ShortenFullpathPipe,
        FileSizePipe,
        UnzipObjectPipe,
        ParentDirPipe,
        SafeDomPipe,
        TrimEndPipe,
        TrimStartPipe
    ]
})
export class PolpwareNgxPipesModule { }
