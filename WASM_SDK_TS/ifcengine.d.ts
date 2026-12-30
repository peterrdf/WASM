// TypeScript bindings for emscripten-generated code.  Automatically generated at compile time.
declare var RuntimeExports: {
    FS: {
        root: null;
        mounts: never[];
        devices: {};
        streams: never[];
        nextInode: number;
        nameTable: never[];
        currentPath: string;
        initialized: boolean;
        ignorePermissions: boolean;
        syncFSRequests: number;
        ErrnoError: {
            new (errno: any): {
                name: string;
                errno: any;
                code: string | undefined;
                message: string;
                stack?: string;
                cause?: unknown;
            };
            isError(error: unknown): error is Error;
        };
        FSStream: {
            new (): {
                shared: {};
                get object(): any;
                set object(val: any);
                node: any;
                get isRead(): boolean;
                get isWrite(): boolean;
                get isAppend(): number;
                flags: any;
                position: any;
            };
        };
        FSNode: {
            new (parent: any, name: any, mode: any, rdev: any): {
                node_ops: {};
                stream_ops: {};
                readMode: number;
                writeMode: any;
                mounted: null;
                parent: any;
                mount: any;
                id: number;
                name: any;
                mode: any;
                rdev: any;
                atime: number;
                mtime: number;
                ctime: number;
                get read(): boolean;
                set read(val: boolean);
                get write(): boolean;
                set write(val: boolean);
                readonly isFolder: any;
                readonly isDevice: any;
                addListener(cb: any, exclusive?: boolean): {
                    listeners: any;
                    entry: {
                        cb: any;
                        exclusive: boolean;
                    };
                };
                notifyListeners(flags: any): void;
                exclTurn: any;
            };
        };
        lookupPath(path: any, opts?: {}): {
            path: string;
            node?: undefined;
        } | {
            path: string;
            node: any;
        };
        getPath(node: any): any;
        hashName(parentid: any, name: any): number;
        hashAddNode(node: any): void;
        hashRemoveNode(node: any): void;
        lookupNode(parent: any, name: any): any;
        createNode(parent: any, name: any, mode: any, rdev?: undefined): any;
        destroyNode(node: any): void;
        isRoot(node: any): boolean;
        isMountpoint(node: any): boolean;
        isFile(mode: any): boolean;
        isDir(mode: any): boolean;
        isLink(mode: any): boolean;
        isChrdev(mode: any): boolean;
        isBlkdev(mode: any): boolean;
        isFIFO(mode: any): boolean;
        isSocket(mode: any): boolean;
        flagsToPermissionString(flag: any): string;
        nodePermissions(node: any, perms: any): any;
        mayLookup(dir: any): any;
        mayCreate(dir: any, name: any): any;
        mayDelete(dir: any, name: any, isdir: any): any;
        mayOpen(node: any, flags: any): any;
        checkOpExists(op: any, err: any): any;
        nextfd(): number;
        getStreamChecked(fd: any): any;
        getStream: (fd: any) => any;
        createStream(stream: any, fd?: number): any;
        closeStream(fd: any): void;
        dupStream(origStream: any, fd?: number): any;
        doSetAttr(stream: any, node: any, attr: any): void;
        chrdev_stream_ops: {
            open(stream: any): void;
            llseek(): never;
        };
        major: (dev: any) => number;
        minor: (dev: any) => number;
        makedev: (ma: any, mi: any) => number;
        registerDevice(dev: any, ops: any): void;
        getDevice: (dev: any) => any;
        getMounts(mount: any): any[];
        syncfs(populate: any, callback: any): void;
        mount(type: any, opts: any, mountpoint: any): any;
        unmount(mountpoint: any): void;
        lookup(parent: any, name: any): any;
        mknod(path: any, mode: any, dev: any): any;
        statfs(path: any): any;
        statfsStream(stream: any): any;
        statfsNode(node: any): {
            bsize: number;
            frsize: number;
            blocks: number;
            bfree: number;
            bavail: number;
            files: any;
            ffree: number;
            fsid: number;
            flags: number;
            namelen: any;
        };
        create(path: any, mode?: number): any;
        mkdir(path: any, mode?: any): any;
        mkdirTree(path: any, mode?: any): void;
        mkdev(path: any, mode: any, dev?: undefined): any;
        symlink(oldpath: any, newpath: any): any;
        link(oldpath: any, newpath: any, flags: any): any;
        rename(old_path: any, new_path: any): void;
        rmdir(path: any): void;
        readdir(path: any): any;
        unlink(path: any): void;
        readlink(path: any): any;
        stat(path: any, dontFollow?: boolean): any;
        fstat(fd: any): any;
        lstat(path: any): any;
        doChmod(stream: any, node: any, mode: any, dontFollow?: boolean): void;
        chmod(path: any, mode: any, dontFollow?: boolean): void;
        lchmod(path: any, mode: any): void;
        fchmod(fd: any, mode: any): void;
        doChown(stream: any, node: any, dontFollow?: boolean): void;
        chown(path: any, uid: any, gid: any, dontFollow?: boolean): void;
        lchown(path: any, uid: any, gid: any): void;
        fchown(fd: any, uid: any, gid: any): void;
        doTruncate(stream: any, node: any, len: any): void;
        truncate(path: any, len: any): void;
        ftruncate(fd: any, len: any): void;
        utime(path: any, atime: any, mtime: any, dontFollow?: boolean): void;
        open(path: any, flags: any, mode?: number): any;
        close(stream: any): void;
        isClosed(stream: any): boolean;
        llseek(stream: any, offset: any, whence: any): any;
        read(stream: any, buffer: any, offset: any, length: any, position?: undefined): any;
        write(stream: any, buffer: any, offset: any, length: any, position?: undefined, canOwn?: undefined): any;
        mmap(stream: any, length: any, position: any, prot: any, flags: any): any;
        msync(stream: any, buffer: any, offset: any, length: any, mmapFlags: any): any;
        ioctl(stream: any, cmd: any, arg: any): any;
        readFile(path: any, opts?: {}): Uint8Array<any>;
        writeFile(path: any, data: any, opts?: {}): void;
        cwd: () => any;
        chdir(path: any): void;
        createDefaultDirectories(): void;
        createDefaultDevices(): void;
        createSpecialDirectories(): void;
        createStandardStreams(input: any, output: any, error: any): void;
        staticInit(): void;
        init(input?: undefined, output?: undefined, error?: undefined): void;
        quit(): void;
        analyzePath(path: any, dontResolveLastLink?: boolean): {
            isRoot: boolean;
            exists: boolean;
            error: number;
            name: null;
            path: null;
            object: null;
            parentExists: boolean;
            parentPath: null;
            parentObject: null;
        };
        createPath(parent: any, path: any, canRead?: undefined, canWrite?: undefined): any;
        createFile(parent: any, name: any, properties: any, canRead?: undefined, canWrite?: undefined): any;
        createDataFile(parent: any, name: any, data?: undefined, canRead?: undefined, canWrite?: undefined, canOwn?: undefined): void;
        createDevice(parent: any, name: any, input?: undefined, output?: undefined): any;
        forceLoadFile(obj: any): true | undefined;
        createLazyFile(parent: any, name: any, url: any, canRead?: undefined, canWrite?: undefined): any;
    };
    /** @type {!Uint8Array} */
    HEAPU8: Uint8Array;
    /**
     * @param {string|null=} returnType
     * @param {Array=} argTypes
     * @param {Array=} args
     * @param {Object=} opts
     */
    ccall: (ident: any, returnType?: (string | null) | undefined, argTypes?: any[] | undefined, args?: any[] | undefined, opts?: Object | undefined) => any;
    /**
     * @param {string=} returnType
     * @param {Array=} argTypes
     * @param {Object=} opts
     */
    cwrap: (ident: any, returnType?: string | undefined, argTypes?: any[] | undefined, opts?: Object | undefined) => (...args: any[]) => any;
    stringToUTF8: (str: any, outPtr: any, maxBytesToWrite: any) => any;
    /**
     * Given a pointer 'ptr' to a null-terminated UTF8-encoded string in the
     * emscripten HEAP, returns a copy of that string as a Javascript String object.
     *
     * @param {number} ptr
     * @param {number=} maxBytesToRead - An optional length that specifies the
     *   maximum number of bytes to read. You can omit this parameter to scan the
     *   string until the first 0 byte. If maxBytesToRead is passed, and the string
     *   at [ptr, ptr+maxBytesToReadr[ contains a null byte in the middle, then the
     *   string will cut short at that byte index.
     * @param {boolean=} ignoreNul - If true, the function will not stop on a NUL character.
     * @return {string}
     */
    UTF8ToString: (ptr: number, maxBytesToRead?: number | undefined, ignoreNul?: boolean | undefined) => string;
    lengthBytesUTF8: (str: any) => number;
    /**
     * @param {number} ptr
     * @param {string} type
     */
    getValue: (ptr: number, type?: string) => any;
    /**
     * @param {number} ptr
     * @param {number} value
     * @param {string} type
     */
    setValue: (ptr: number, value: number, type?: string) => void;
    requestFullscreen: any;
    FS_createPath: (...args: any[]) => any;
    FS_createDataFile: (...args: any[]) => any;
    FS_preloadFile: (parent: any, name: any, url: any, canRead?: undefined, canWrite?: undefined, dontCreateFile?: undefined, canOwn?: undefined, preFinish?: undefined) => Promise<void>;
    FS_unlink: (...args: any[]) => any;
    FS_createLazyFile: (...args: any[]) => any;
    FS_createDevice: (...args: any[]) => any;
    addRunDependency: (id: any) => void;
    removeRunDependency: (id: any) => void;
};
interface WasmModule {
  _GetRevision(_0: number): BigInt;
  _GetRevisionW(_0: number): BigInt;
  _GetProtection(): BigInt;
  _GetEnvironment(_0: number, _1: number): BigInt;
  _GetEnvironmentW(_0: number, _1: number): BigInt;
  _SetAssertionFile(_0: number): void;
  _SetAssertionFileW(_0: number): void;
  _GetAssertionFile(_0: number): number;
  _GetAssertionFileW(_0: number): number;
  _SetCharacterSerialization(_0: BigInt, _1: BigInt, _2: BigInt, _3: number): BigInt;
  _GetCharacterSerialization(_0: BigInt, _1: number, _2: number): BigInt;
  _SetModellingStyle(_0: BigInt, _1: BigInt, _2: BigInt): void;
  _GetModellingStyle(_0: BigInt, _1: BigInt): BigInt;
  _AbortModel(_0: BigInt, _1: BigInt): BigInt;
  _GetSessionMetaInfo(_0: number, _1: number, _2: number, _3: number): BigInt;
  _GetModelMetaInfo(_0: BigInt, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): BigInt;
  _GetInstanceMetaInfo(_0: BigInt, _1: number, _2: number): BigInt;
  _GetSmoothness(_0: BigInt, _1: number): BigInt;
  _AddState(_0: BigInt, _1: BigInt): void;
  _GetModel(_0: BigInt): BigInt;
  _OrderedHandles(_0: BigInt, _1: number, _2: number, _3: number, _4: BigInt, _5: BigInt): void;
  _PeelArray(_0: number, _1: number, _2: BigInt): void;
  _SetInternalCheck(_0: BigInt, _1: BigInt, _2: BigInt): void;
  _GetInternalCheck(_0: BigInt, _1: BigInt): BigInt;
  _GetInternalCheckIssueCnt(_0: BigInt): BigInt;
  _GetInternalCheckIssue(_0: BigInt, _1: number, _2: number, _3: number): void;
  _GetInternalCheckIssueW(_0: BigInt, _1: number, _2: number, _3: number): void;
  _ValidateResource(_0: BigInt): BigInt;
  _CloseSession(): BigInt;
  _CleanMemory(): void;
  _ClearCache(_0: BigInt): void;
  _AllocModelMemory(_0: BigInt, _1: BigInt): BigInt;
  _SetExternalReferenceData(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _GetExternalReferenceData(_0: BigInt, _1: BigInt): BigInt;
  _GetExternalReferenceDataId(_0: BigInt, _1: number): BigInt;
  _CreateModel(): BigInt;
  _OpenModel(_0: number): BigInt;
  _OpenModelW(_0: number): BigInt;
  _OpenModelS(_0: number): BigInt;
  _OpenModelA(_0: number, _1: BigInt): BigInt;
  _ImportModel(_0: BigInt, _1: number): BigInt;
  _ImportModelW(_0: BigInt, _1: number): BigInt;
  _ImportModelS(_0: BigInt, _1: number): BigInt;
  _ImportModelA(_0: BigInt, _1: number, _2: BigInt): BigInt;
  _SaveInstanceTree(_0: BigInt, _1: number): BigInt;
  _SaveInstanceTreeW(_0: BigInt, _1: number): BigInt;
  _SaveInstanceTreeS(_0: BigInt, _1: number, _2: BigInt): BigInt;
  _SaveInstanceTreeA(_0: BigInt, _1: number, _2: number): BigInt;
  _SaveInstanceNetwork(_0: BigInt, _1: number, _2: number): BigInt;
  _SaveInstanceNetworkW(_0: BigInt, _1: number, _2: number): BigInt;
  _SaveInstanceNetworkS(_0: BigInt, _1: number, _2: number, _3: BigInt): BigInt;
  _SaveInstanceNetworkA(_0: BigInt, _1: number, _2: number, _3: number): BigInt;
  _SaveModel(_0: BigInt, _1: number): BigInt;
  _SaveModelW(_0: BigInt, _1: number): BigInt;
  _SaveModelS(_0: BigInt, _1: number, _2: BigInt): BigInt;
  _SaveModelA(_0: BigInt, _1: number, _2: number): BigInt;
  _SetOverrideFileIO(_0: BigInt, _1: BigInt, _2: BigInt): void;
  _GetOverrideFileIO(_0: BigInt, _1: BigInt): BigInt;
  _CopyInstanceTree(_0: BigInt, _1: BigInt): BigInt;
  _CopyInstanceNetwork(_0: BigInt, _1: number, _2: BigInt): BigInt;
  _EncodeBase64(_0: number, _1: number, _2: BigInt, _3: number): BigInt;
  _EncodeBase64W(_0: number, _1: number, _2: BigInt, _3: number): BigInt;
  _DecodeBase64(_0: number, _1: number, _2: BigInt): BigInt;
  _DecodeBase64W(_0: number, _1: number, _2: BigInt): BigInt;
  _CopyModel(_0: BigInt, _1: BigInt, _2: number, _3: BigInt): BigInt;
  _CloseModel(_0: BigInt): BigInt;
  _IsModel(_0: BigInt): BigInt;
  _CreateClass(_0: BigInt, _1: number): BigInt;
  _CreateClassW(_0: BigInt, _1: number): BigInt;
  _GetClassByName(_0: BigInt, _1: number): BigInt;
  _GetClassByNameW(_0: BigInt, _1: number): BigInt;
  _GetClassesByIterator(_0: BigInt, _1: BigInt): BigInt;
  _SetClassParent(_0: BigInt, _1: BigInt): BigInt;
  _SetClassParentEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _UnsetClassParent(_0: BigInt, _1: BigInt): BigInt;
  _UnsetClassParentEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _IsClassAncestor(_0: BigInt, _1: BigInt): BigInt;
  _GetClassParentsByIterator(_0: BigInt, _1: BigInt): BigInt;
  _SetNameOfClass(_0: BigInt, _1: number): BigInt;
  _SetNameOfClassW(_0: BigInt, _1: number): BigInt;
  _SetNameOfClassEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _SetNameOfClassWEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _GetNameOfClass(_0: BigInt, _1: number): number;
  _GetNameOfClassW(_0: BigInt, _1: number): number;
  _GetNameOfClassEx(_0: BigInt, _1: BigInt, _2: number): number;
  _GetNameOfClassWEx(_0: BigInt, _1: BigInt, _2: number): number;
  _GetClassPropertyByIterator(_0: BigInt, _1: BigInt, _2: number, _3: number): BigInt;
  _GetClassPropertyByIteratorEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: number): BigInt;
  _SetClassPropertyCardinalityRestriction(_0: BigInt, _1: BigInt, _2: BigInt, _3: BigInt): void;
  _SetClassPropertyCardinalityRestrictionEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: BigInt, _4: BigInt): void;
  _GetClassPropertyCardinalityRestriction(_0: BigInt, _1: BigInt, _2: number, _3: number): void;
  _GetClassPropertyCardinalityRestrictionEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: number): void;
  _GetClassPropertyAggregatedCardinalityRestriction(_0: BigInt, _1: BigInt, _2: number, _3: number): void;
  _GetClassPropertyAggregatedCardinalityRestrictionEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: number): void;
  _GetGeometryClass(_0: BigInt): BigInt;
  _GetGeometryClassEx(_0: BigInt, _1: BigInt): BigInt;
  _IsClass(_0: BigInt): BigInt;
  _CreateProperty(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _CreatePropertyW(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _GetPropertyByName(_0: BigInt, _1: number): BigInt;
  _GetPropertyByNameW(_0: BigInt, _1: number): BigInt;
  _GetPropertiesByIterator(_0: BigInt, _1: BigInt): BigInt;
  _SetPropertyRangeRestriction(_0: BigInt, _1: BigInt, _2: BigInt): void;
  _SetPropertyRangeRestrictionEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: BigInt): void;
  _GetRangeRestrictionsByIterator(_0: BigInt, _1: BigInt): BigInt;
  _GetRangeRestrictionsByIteratorEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _GetPropertyParentsByIterator(_0: BigInt, _1: BigInt): BigInt;
  _SetNameOfProperty(_0: BigInt, _1: number): BigInt;
  _SetNameOfPropertyW(_0: BigInt, _1: number): BigInt;
  _SetNameOfPropertyEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _SetNameOfPropertyWEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _GetNameOfProperty(_0: BigInt, _1: number): number;
  _GetNameOfPropertyW(_0: BigInt, _1: number): number;
  _GetNameOfPropertyEx(_0: BigInt, _1: BigInt, _2: number): number;
  _GetNameOfPropertyWEx(_0: BigInt, _1: BigInt, _2: number): number;
  _SetPropertyType(_0: BigInt, _1: BigInt): BigInt;
  _GetPropertyType(_0: BigInt): BigInt;
  _SetPropertyTypeEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _GetPropertyTypeEx(_0: BigInt, _1: BigInt): BigInt;
  _RemoveProperty(_0: BigInt): BigInt;
  _RemovePropertyEx(_0: BigInt, _1: BigInt): BigInt;
  _IsProperty(_0: BigInt): BigInt;
  _CreateInstance(_0: BigInt, _1: number): BigInt;
  _CreateInstanceW(_0: BigInt, _1: number): BigInt;
  _CreateInstanceEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _CreateInstanceWEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _GetInstancesByIterator(_0: BigInt, _1: BigInt): BigInt;
  _GetInstanceClass(_0: BigInt): BigInt;
  _GetInstanceClassEx(_0: BigInt, _1: BigInt): BigInt;
  _GetInstanceClassByIterator(_0: BigInt, _1: BigInt): BigInt;
  _GetInstanceClassByIteratorEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _GetInstanceGeometryClass(_0: BigInt): BigInt;
  _GetInstanceGeometryClassEx(_0: BigInt, _1: BigInt): BigInt;
  _SetInstanceClass(_0: BigInt, _1: BigInt): BigInt;
  _SetInstanceClassEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _UnsetInstanceClass(_0: BigInt, _1: BigInt): BigInt;
  _UnsetInstanceClassEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _GetInstancePropertyByIterator(_0: BigInt, _1: BigInt): BigInt;
  _GetInstancePropertyByIteratorEx(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _GetInstanceInverseReferencesByIterator(_0: BigInt, _1: BigInt): BigInt;
  _GetInstanceReferencesByIterator(_0: BigInt, _1: BigInt): BigInt;
  _ConsolidateInstanceTree(_0: BigInt): BigInt;
  _SetNameOfInstance(_0: BigInt, _1: number): BigInt;
  _SetNameOfInstanceW(_0: BigInt, _1: number): BigInt;
  _SetNameOfInstanceEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _SetNameOfInstanceWEx(_0: BigInt, _1: BigInt, _2: number): BigInt;
  _GetNameOfInstance(_0: BigInt, _1: number): number;
  _GetNameOfInstanceW(_0: BigInt, _1: number): number;
  _GetNameOfInstanceEx(_0: BigInt, _1: BigInt, _2: number): number;
  _GetNameOfInstanceWEx(_0: BigInt, _1: BigInt, _2: number): number;
  _SetDatatypeProperty(_0: BigInt, _1: BigInt, _2: number, _3: BigInt): BigInt;
  _SetDatatypePropertyEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: BigInt): BigInt;
  _GetDatatypeProperty(_0: BigInt, _1: BigInt, _2: number, _3: number): BigInt;
  _GetDatatypePropertyEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: number): BigInt;
  _SetObjectProperty(_0: BigInt, _1: BigInt, _2: number, _3: BigInt): BigInt;
  _SetObjectPropertyEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: BigInt): BigInt;
  _GetObjectProperty(_0: BigInt, _1: BigInt, _2: number, _3: number): BigInt;
  _GetObjectPropertyEx(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: number): BigInt;
  _CreateInstanceInContextStructure(_0: BigInt): BigInt;
  _DestroyInstanceInContextStructure(_0: BigInt): void;
  _InstanceInContextChild(_0: BigInt): BigInt;
  _InstanceInContextNext(_0: BigInt): BigInt;
  _InstanceInContextIsUpdated(_0: BigInt): BigInt;
  _RemoveInstance(_0: BigInt): BigInt;
  _RemoveInstanceRecursively(_0: BigInt): BigInt;
  _RemoveInstances(_0: BigInt): BigInt;
  _IsInstance(_0: BigInt): BigInt;
  _CalculateInstance(_0: BigInt, _1: number, _2: number, _3: number): BigInt;
  _UpdateInstance(_0: BigInt): BigInt;
  _IsUpToDate(_0: BigInt): number;
  _SetPropertyDerived(_0: BigInt, _1: BigInt, _2: number): void;
  _GetPropertyDerived(_0: BigInt, _1: BigInt): number;
  _GetClassModificationMark(_0: BigInt): BigInt;
  _UpdateClassModificationMark(_0: BigInt): void;
  _InferenceInstance(_0: BigInt): BigInt;
  _UpdateInstanceVertexBuffer(_0: BigInt, _1: number): BigInt;
  _UpdateInstanceVertexBufferTrimmed(_0: BigInt, _1: number, _2: BigInt, _3: BigInt): BigInt;
  _UpdateInstanceIndexBuffer(_0: BigInt, _1: number): BigInt;
  _UpdateInstanceIndexBufferTrimmed(_0: BigInt, _1: number, _2: BigInt, _3: BigInt): BigInt;
  _UpdateInstanceTransformationBuffer(_0: BigInt, _1: number): BigInt;
  _ClearedInstanceExternalBuffers(_0: BigInt): void;
  _ClearedExternalBuffers(_0: BigInt): void;
  _GetConceptualFaceCnt(_0: BigInt): BigInt;
  _GetConceptualFaceDiscriminator(_0: BigInt, _1: BigInt, _2: number): number;
  _GetConceptualFaceDiscriminatorW(_0: BigInt, _1: BigInt, _2: number): number;
  _GetConceptualFace(_0: BigInt, _1: BigInt, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number, _10: number, _11: number): BigInt;
  _GetConceptualFaceMatrix(_0: BigInt, _1: BigInt, _2: number): number;
  _GetConceptualFaceMaterial(_0: BigInt): BigInt;
  _GetConceptualFaceOriginCnt(_0: BigInt): BigInt;
  _GetConceptualFaceOrigin(_0: BigInt, _1: BigInt): BigInt;
  _GetConceptualFaceOriginEx(_0: BigInt, _1: BigInt, _2: number, _3: number): void;
  _GetConceptualFaceXYZ2UV(_0: BigInt, _1: BigInt, _2: number, _3: number, _4: number, _5: number, _6: number): number;
  _GetConceptualFaceUV2XYZ(_0: BigInt, _1: BigInt, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number): number;
  _GetFaceCnt(_0: BigInt): BigInt;
  _GetFace(_0: BigInt, _1: BigInt, _2: number, _3: number): void;
  _GetDependingPropertyCnt(_0: BigInt, _1: BigInt): BigInt;
  _GetDependingProperty(_0: BigInt, _1: BigInt, _2: BigInt, _3: number, _4: number): void;
  _SetFormat(_0: BigInt, _1: BigInt, _2: BigInt): BigInt;
  _GetFormat(_0: BigInt, _1: BigInt): BigInt;
  _GetVertexDataOffset(_0: BigInt, _1: BigInt): number;
  _SetBehavior(_0: BigInt, _1: BigInt, _2: BigInt): void;
  _GetBehavior(_0: BigInt, _1: BigInt): BigInt;
  _SetVertexBufferTransformation(_0: BigInt, _1: number): void;
  _GetVertexBufferTransformation(_0: BigInt, _1: number): void;
  _SetIndexBufferOffset(_0: BigInt, _1: BigInt): void;
  _GetIndexBufferOffset(_0: BigInt): BigInt;
  _SetVertexBufferOffset(_0: BigInt, _1: number, _2: number, _3: number): void;
  _GetVertexBufferOffset(_0: BigInt, _1: number, _2: number, _3: number): void;
  _SetDefaultColor(_0: BigInt, _1: number, _2: number, _3: number, _4: number): void;
  _GetDefaultColor(_0: BigInt, _1: number, _2: number, _3: number, _4: number): void;
  _CheckConsistency(_0: BigInt, _1: BigInt): BigInt;
  _CheckInstanceConsistency(_0: BigInt, _1: BigInt): BigInt;
  _IsDuplicate(_0: BigInt, _1: BigInt, _2: number, _3: number, _4: number, _5: number): number;
  _GetPerimeter(_0: BigInt): number;
  _GetArea(_0: BigInt, _1: number, _2: number): number;
  _GetVolume(_0: BigInt, _1: number, _2: number): number;
  _GetCenter(_0: BigInt, _1: number, _2: number, _3: number): void;
  _GetCentroid(_0: BigInt, _1: number, _2: number, _3: number): number;
  _GetConceptualFacePerimeter(_0: BigInt): number;
  _GetConceptualFaceArea(_0: BigInt, _1: number, _2: number): number;
  _SetBoundingBoxReference(_0: BigInt, _1: number, _2: number, _3: number): void;
  _GetBoundingBox(_0: BigInt, _1: number, _2: number, _3: number): number;
  _GetRelativeTransformation(_0: BigInt, _1: BigInt, _2: number): void;
  _GetDistance(_0: BigInt, _1: BigInt, _2: number, _3: number, _4: number): number;
  _GetVertexColor(_0: BigInt, _1: number, _2: BigInt, _3: BigInt, _4: number, _5: number, _6: number, _7: number): void;
  _GetConceptualFaceEx(_0: BigInt, _1: BigInt, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number, _10: number, _11: number): BigInt;
  _GetTriangles(_0: BigInt, _1: number, _2: number, _3: number, _4: number): void;
  _GetLines(_0: BigInt, _1: number, _2: number, _3: number, _4: number): void;
  _GetPoints(_0: BigInt, _1: number, _2: number, _3: number, _4: number): void;
  _GetPropertyRestrictionsConsolidated(_0: BigInt, _1: BigInt, _2: number, _3: number): void;
  _IsGeometryType(_0: BigInt): number;
  _SetObjectTypeProperty(_0: BigInt, _1: BigInt, _2: number, _3: BigInt): BigInt;
  _GetObjectTypeProperty(_0: BigInt, _1: BigInt, _2: number, _3: number): BigInt;
  _SetDataTypeProperty(_0: BigInt, _1: BigInt, _2: number, _3: BigInt): BigInt;
  _GetDataTypeProperty(_0: BigInt, _1: BigInt, _2: number, _3: number): BigInt;
  _InstanceCopyCreated(_0: BigInt): void;
  _GetPropertyByNameAndType(_0: BigInt, _1: number, _2: BigInt): BigInt;
  _GetParentsByIterator(_0: BigInt, _1: BigInt): BigInt;
  __Z17GetConceptualFacexxPxS_(_0: BigInt, _1: BigInt, _2: number, _3: number): BigInt;
  __Z9Intersectxx(_0: BigInt, _1: BigInt): BigInt;
  _SetSPFFHeader(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number, _10: number): void;
  _SetSPFFHeaderItem(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _GetSPFFHeaderItem(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _GetDateTime(_0: number, _1: number): number;
  _GetDateTimeW(_0: number, _1: number): number;
  _GetLibraryIdentifier(_0: number): number;
  _GetLibraryIdentifierW(_0: number): number;
  _GetSchemaName(_0: number, _1: number): number;
  _GetSchemaNameW(_0: number, _1: number): number;
  _engiSetMappingSupport(_0: number, _1: number): number;
  _engiGetMappingSupport(_0: number): number;
  _sdaiCreateModelBN(_0: number, _1: number, _2: number): number;
  _sdaiOpenModelBN(_0: number, _1: number, _2: number): number;
  _sdaiCreateModelBNUnicode(_0: number, _1: number, _2: number): number;
  _sdaiOpenModelBNUnicode(_0: number, _1: number, _2: number): number;
  _engiOpenModelByStream(_0: number, _1: number, _2: number): number;
  _engiOpenModelByArray(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiSaveModelBN(_0: number, _1: number): number;
  _sdaiSaveModelBNUnicode(_0: number, _1: number): number;
  _engiSaveModelByStream(_0: number, _1: number, _2: number): number;
  _engiSaveModelByArray(_0: number, _1: number, _2: number): number;
  _sdaiSaveModelAsXmlBN(_0: number, _1: number): number;
  _sdaiSaveModelAsXmlBNUnicode(_0: number, _1: number): number;
  _sdaiSaveModelAsSimpleXmlBN(_0: number, _1: number): number;
  _sdaiSaveModelAsSimpleXmlBNUnicode(_0: number, _1: number): number;
  _sdaiSaveModelAsJsonBN(_0: number, _1: number): number;
  _sdaiSaveModelAsJsonBNUnicode(_0: number, _1: number): number;
  _engiSaveSchemaBN(_0: number, _1: number): number;
  _engiSaveSchemaBNUnicode(_0: number, _1: number): number;
  _sdaiCloseModel(_0: number): number;
  _setPrecisionDoubleExport(_0: number, _1: number, _2: number, _3: number): void;
  _engiGetNextTypeDeclarationIterator(_0: number, _1: number): number;
  _engiGetTypeDeclarationFromIterator(_0: number, _1: number): number;
  _engiGetSchemaScriptDeclarationByIterator(_0: number, _1: number): number;
  _engiGetDeclarationType(_0: number): number;
  _engiGetEnumerationElement(_0: number, _1: number): number;
  _engiGetSelectElement(_0: number, _1: number): number;
  _engiGetDefinedType(_0: number, _1: number, _2: number): number;
  _engiGetScriptText(_0: number, _1: number, _2: number): void;
  _engiEvaluateScriptExpression(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _sdaiGetEntity(_0: number, _1: number): number;
  _sdaiGetComplexEntity(_0: number, _1: number): number;
  _sdaiGetComplexEntityBN(_0: number, _1: number, _2: number): number;
  _engiGetEntityModel(_0: number): number;
  _engiGetEntityAttributePosition(_0: number, _1: number, _2: number): number;
  _engiGetEntityCount(_0: number): number;
  _engiGetEntityElement(_0: number, _1: number): number;
  _sdaiGetEntityExtent(_0: number, _1: number): number;
  _sdaiGetEntityExtentBN(_0: number, _1: number): number;
  _engiGetEntityNameEx(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetEntityName(_0: number, _1: number, _2: number): number;
  _engiGetEntityNoAttributes(_0: number): number;
  _engiGetEntityNoAttributesEx(_0: number, _1: number, _2: number): number;
  _engiGetEntityParent(_0: number): number;
  _engiGetEntityNoParents(_0: number): number;
  _engiGetEntityParentEx(_0: number, _1: number): number;
  _engiIsParentOf(_0: number, _1: number): number;
  _engiGetAttrDerived(_0: number, _1: number): number;
  _engiGetAttrDerivedBN(_0: number, _1: number): number;
  _engiIsAttrInverse(_0: number): number;
  _engiIsAttrInverseBN(_0: number, _1: number): number;
  _engiIsAttrOptional(_0: number): number;
  _engiIsAttrOptionalBN(_0: number, _1: number): number;
  _engiGetAttrRedeclarationByIterator(_0: number, _1: number, _2: number): number;
  _engiGetAttrDomainName(_0: number, _1: number): number;
  _engiGetAttrDomainNameBN(_0: number, _1: number, _2: number): number;
  _engiIsEntityAbstract(_0: number): number;
  _engiGetEntityIsAbstract(_0: number): number;
  _engiIsEntityAbstractBN(_0: number, _1: number): number;
  _engiGetEntityIsAbstractBN(_0: number, _1: number): number;
  _engiGetEnumerationValue(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetEntityAttributeByIterator(_0: number, _1: number): number;
  _sdaiGetInstanceType(_0: number): number;
  _engiGetAggregationDefinition(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number): void;
  _engiGetEntityUniqueRuleByIterator(_0: number, _1: number, _2: number): number;
  _engiGetEntityUniqueRuleAttributeByIterator(_0: number, _1: number, _2: number): number;
  _engiGetEntityWhereRuleByIterator(_0: number, _1: number, _2: number): number;
  _sdaiGetADBType(_0: number): number;
  _sdaiGetADBTypePath(_0: number, _1: number): number;
  _sdaiGetADBValue(_0: number, _1: number, _2: number): number;
  _sdaiPutADBValue(_0: number, _1: number, _2: number): void;
  _sdaiCreateEmptyADB(): number;
  _sdaiCreateADB(_0: number, _1: number): number;
  _sdaiDeleteADB(_0: number): void;
  _sdaiGetAggrByIndex(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiPutAggrByIndex(_0: number, _1: number, _2: number, _3: number): void;
  _engiGetAggrType(_0: number, _1: number): void;
  _engiGetAggrTypex(_0: number, _1: number): void;
  _sdaiGetAttr(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiGetAttrBN(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiGetAttrDefinition(_0: number, _1: number): number;
  _sdaiGetAttrBNUnicode(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiGetStringAttrBN(_0: number, _1: number): number;
  _sdaiGetInstanceAttrBN(_0: number, _1: number): number;
  _sdaiGetAggregationAttrBN(_0: number, _1: number): number;
  _engiGetAttrTraits(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number): void;
  _engiGetAttrName(_0: number, _1: number, _2: number): number;
  _engiGetAttrDefiningEntity(_0: number): number;
  _engiIsAttrExplicit(_0: number): number;
  _engiIsAttrExplicitBN(_0: number, _1: number): number;
  _sdaiGetInstanceModel(_0: number): number;
  _sdaiGetMemberCount(_0: number): number;
  _sdaiIsKindOf(_0: number, _1: number): number;
  _sdaiIsKindOfBN(_0: number, _1: number): number;
  _engiGetAttrType(_0: number): number;
  _engiGetAttrTypeBN(_0: number, _1: number): number;
  _engiGetExpressAttrType(_0: number): number;
  _engiGetAttrAggregation(_0: number): number;
  _engiGetInstanceAttrType(_0: number, _1: number): number;
  _engiGetInstanceAttrTypeBN(_0: number, _1: number): number;
  _sdaiIsInstanceOf(_0: number, _1: number): number;
  _sdaiIsInstanceOfBN(_0: number, _1: number): number;
  _sdaiIsEqual(_0: number, _1: number): number;
  _sdaiValidateAttribute(_0: number, _1: number): number;
  _sdaiValidateAttributeBN(_0: number, _1: number): number;
  _engiGetInstanceClassInfo(_0: number): number;
  _engiGetInstanceClassInfoUC(_0: number): number;
  _engiGetInstanceMetaInfo(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiFindInstanceUsers(_0: number, _1: number, _2: number): number;
  _sdaiFindInstanceUsedIn(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiFindInstanceUsedInBN(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiPrepend(_0: number, _1: number, _2: number): void;
  _sdaiAppend(_0: number, _1: number, _2: number): void;
  _sdaiAdd(_0: number, _1: number, _2: number): void;
  _sdaiInsertByIndex(_0: number, _1: number, _2: number, _3: number): void;
  _sdaiInsertBefore(_0: number, _1: number, _2: number): void;
  _sdaiInsertAfter(_0: number, _1: number, _2: number): void;
  _sdaiCreateAggr(_0: number, _1: number): number;
  _sdaiCreateAggrBN(_0: number, _1: number): number;
  _sdaiCreateNPL(): number;
  _sdaiDeleteNPL(_0: number): void;
  _sdaiCreateNestedAggr(_0: number): number;
  _sdaiCreateNestedAggrByIndexADB(_0: number, _1: number, _2: number): number;
  _sdaiCreateNestedAggrByIndex(_0: number, _1: number): number;
  _sdaiInsertNestedAggrByIndex(_0: number, _1: number): number;
  _sdaiInsertNestedAggrByIndexADB(_0: number, _1: number, _2: number): number;
  _sdaiCreateNestedAggrByItr(_0: number): number;
  _sdaiCreateNestedAggrByItrADB(_0: number, _1: number): number;
  _sdaiInsertNestedAggrBefore(_0: number): number;
  _sdaiInsertNestedAggrBeforeADB(_0: number, _1: number): number;
  _sdaiInsertNestedAggrAfter(_0: number): number;
  _sdaiInsertNestedAggrAfterADB(_0: number, _1: number): number;
  _sdaiCreateNestedAggrADB(_0: number, _1: number): number;
  _sdaiRemoveByIndex(_0: number, _1: number): void;
  _sdaiRemoveByIterator(_0: number): void;
  _sdaiRemove(_0: number, _1: number, _2: number): void;
  _sdaiTestArrayByIndex(_0: number, _1: number): number;
  _sdaiTestArrayByItr(_0: number): number;
  _sdaiCreateInstance(_0: number, _1: number): number;
  _sdaiCreateInstanceBN(_0: number, _1: number): number;
  _sdaiCreateComplexInstance(_0: number, _1: number): number;
  _sdaiCreateComplexInstanceBN(_0: number, _1: number, _2: number): number;
  _sdaiDeleteInstance(_0: number): void;
  _sdaiPutADBTypePath(_0: number, _1: number, _2: number): void;
  _sdaiPutAttr(_0: number, _1: number, _2: number, _3: number): void;
  _sdaiPutAttrBN(_0: number, _1: number, _2: number, _3: number): void;
  _sdaiUnsetAttr(_0: number, _1: number): void;
  _sdaiUnsetAttrBN(_0: number, _1: number): void;
  _engiSetComment(_0: number, _1: number): void;
  _engiGetInstanceLocalId(_0: number): BigInt;
  _sdaiTestAttr(_0: number, _1: number): number;
  _sdaiTestAttrBN(_0: number, _1: number): number;
  _sdaiCreateInstanceEI(_0: number, _1: number, _2: BigInt): number;
  _sdaiCreateInstanceBNEI(_0: number, _1: number, _2: BigInt): number;
  _sdaiCreateIterator(_0: number): number;
  _sdaiDeleteIterator(_0: number): void;
  _sdaiBeginning(_0: number): void;
  _sdaiNext(_0: number): number;
  _sdaiPrevious(_0: number): number;
  _sdaiEnd(_0: number): void;
  _sdaiIsMember(_0: number, _1: number, _2: number): number;
  _sdaiGetAggrElementBoundByItr(_0: number): number;
  _sdaiGetAggrElementBoundByIndex(_0: number, _1: number): number;
  _sdaiGetLowerBound(_0: number): number;
  _sdaiGetUpperBound(_0: number): number;
  _sdaiGetLowerIndex(_0: number): number;
  _sdaiGetUpperIndex(_0: number): number;
  _sdaiUnsetArrayByIndex(_0: number, _1: number): void;
  _sdaiUnsetArrayByItr(_0: number): void;
  _sdaiPutAggrByIterator(_0: number, _1: number, _2: number): void;
  _sdaiReindexArray(_0: number): void;
  _sdaiResetArrayIndex(_0: number, _1: number, _2: number): void;
  _engiEnableDerivedAttributes(_0: number, _1: number): number;
  _engiEvaluateAllDerivedAttributes(_0: number, _1: number): void;
  _engiIsComplexEntity(_0: number): number;
  _setSegmentation(_0: number, _1: number, _2: number): void;
  _getSegmentation(_0: number, _1: number, _2: number): void;
  _setEpsilon(_0: number, _1: number, _2: number, _3: number): void;
  _getEpsilon(_0: number, _1: number, _2: number, _3: number): number;
  _circleSegments(_0: number, _1: number): void;
  _setMaximumSegmentationLength(_0: number, _1: number): void;
  _getProjectUnitConversionFactor(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _getProjectUnitConversionFactorW(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _getUnitInstanceConversionFactor(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _getUnitInstanceConversionFactorW(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _setBRepProperties(_0: number, _1: BigInt, _2: number, _3: number, _4: number): void;
  _cleanMemory(_0: number, _1: number): void;
  _internalGetP21Line(_0: number): BigInt;
  _internalForceInstanceFromP21Line(_0: number, _1: BigInt): number;
  _internalGetInstanceFromP21Line(_0: number, _1: BigInt): number;
  _internalGetXMLID(_0: number, _1: number): number;
  _setStringUnicode(_0: number): number;
  _getStringUnicode(): number;
  _engiSetStringEncoding(_0: number, _1: number): number;
  _setFilter(_0: number, _1: number, _2: number): void;
  _getFilter(_0: number, _1: number): number;
  _setSerialization(_0: number, _1: number, _2: number): void;
  _getSerialization(_0: number, _1: number): number;
  _xxxxGetEntityAndSubTypesExtent(_0: number, _1: number): number;
  _xxxxGetEntityAndSubTypesExtentBN(_0: number, _1: number): number;
  _xxxxGetAllInstances(_0: number): number;
  _xxxxGetInstancesUsing(_0: number): number;
  _xxxxDeleteFromAggregation(_0: number, _1: number, _2: number): number;
  _xxxxGetAttrDefinitionByValue(_0: number, _1: number): number;
  _iterateOverInstances(_0: number, _1: number, _2: number, _3: number): number;
  _sdaiGetAggrByIterator(_0: number, _1: number, _2: number): number;
  _internalSetLink(_0: number, _1: number, _2: number): void;
  _internalAddAggrLink(_0: number, _1: number): void;
  _engiGetNotReferedAggr(_0: number, _1: number): void;
  _engiGetAttributeAggr(_0: number, _1: number): void;
  _sdaiErrorQuery(): number;
  _InitializeMultiThreading(_0: number, _1: number): number;
  _CreateOwlModelMultiThreadingWrapper(_0: number, _1: BigInt, _2: number): number;
  _owlGetModel(_0: number, _1: number): void;
  _owlConnectModel(_0: number, _1: BigInt): number;
  _owlGetInstance(_0: number, _1: number, _2: number): void;
  _owlMaterialInstance(_0: number, _1: number, _2: number): void;
  _owlBuildInstance(_0: number, _1: number, _2: number): void;
  _owlBuildInstanceMT(_0: number, _1: number): BigInt;
  _owlBuildInstanceInContext(_0: number, _1: number, _2: number): void;
  _owlBuildInstanceInContextMT(_0: number, _1: number, _2: number): BigInt;
  _engiInstanceUsesSegmentation(_0: number): number;
  _owlBuildInstances(_0: number, _1: number, _2: number, _3: number, _4: number): void;
  _owlGetMappedItem(_0: number, _1: number, _2: number, _3: number): void;
  _getInstanceDerivedPropertiesInModelling(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _getInstanceDerivedBoundingBox(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number): number;
  _getInstanceTransformationMatrix(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number, _10: number, _11: number, _12: number, _13: number, _14: number, _15: number, _16: number, _17: number): number;
  _getInstanceDerivedTransformationMatrix(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number, _10: number, _11: number, _12: number, _13: number, _14: number, _15: number, _16: number, _17: number): number;
  _internalGetBoundingBox(_0: number, _1: number): number;
  _internalGetCenter(_0: number, _1: number): number;
  _getRootAxis2Placement(_0: number, _1: number): number;
  _getGlobalPlacement(_0: number, _1: number): number;
  _setGlobalPlacement(_0: number, _1: number, _2: number): number;
  _getTimeStamp(_0: number): number;
  _setInstanceReference(_0: number, _1: number): number;
  _getInstanceReference(_0: number): number;
  _inferenceInstance(_0: number): number;
  _sdaiValidateSchemaInstance(_0: number): number;
  _engiGetAggrUnknownElement(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetEntityAttributeByIndex(_0: number, _1: number, _2: number, _3: number): number;
  _iterateOverProperties(_0: number, _1: number): number;
  _engiGetEntityAttributeIndex(_0: number, _1: number): number;
  _engiGetAttrIndexBN(_0: number, _1: number): number;
  _engiGetEntityAttributeIndexEx(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetAttrIndexExBN(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetEntityArgumentName(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetAttrNameByIndex(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetEntityArgumentType(_0: number, _1: number, _2: number): void;
  _engiGetAttrTypeByIndex(_0: number, _1: number, _2: number): void;
  _engiGetAttrOptional(_0: number): number;
  _engiGetAttrOptionalBN(_0: number, _1: number): number;
  _engiGetAttrInverse(_0: number): number;
  _engiGetAttrInverseBN(_0: number, _1: number): number;
  _engiAttrIsInverse(_0: number): number;
  _engiGetAttrDomain(_0: number, _1: number): number;
  _engiGetAttrDomainBN(_0: number, _1: number, _2: number): number;
  _engiGetAttributeTraits(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number): void;
  _engiGetEntityNoArguments(_0: number): number;
  _engiGetArgumentType(_0: number): number;
  _engiGetAttributeType(_0: number): number;
  _engiGetEntityArgumentIndex(_0: number, _1: number): number;
  _engiGetAggrElement(_0: number, _1: number, _2: number, _3: number): number;
  _engiGetEntityArgument(_0: number, _1: number): number;
  _sdaiGetADBTypePathx(_0: number, _1: number, _2: number): number;
  _xxxxOpenModelByStream(_0: number, _1: number, _2: number): number;
  _sdaiplusGetAggregationType(_0: number, _1: number): number;
  _xxxxGetAttrType(_0: number, _1: number, _2: number): number;
  _xxxxGetAttrTypeBN(_0: number, _1: number, _2: number): number;
  _GetSPFFHeaderItemUnicode(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _engiGetAttrIndex(_0: number): number;
  _engiGetAttrIndexEx(_0: number, _1: number, _2: number): number;
  _xxxxGetAttrNameByIndex(_0: number, _1: number, _2: number): number;
  _validateSetOptions(_0: number, _1: number, _2: number, _3: BigInt, _4: BigInt): void;
  _validateGetOptions(_0: number, _1: number, _2: number, _3: BigInt): BigInt;
  _validateModel(_0: number): number;
  _validateInstance(_0: number): number;
  _validateFreeResults(_0: number): void;
  _validateGetFirstIssue(_0: number): number;
  _validateGetNextIssue(_0: number): number;
  _validateGetStatus(_0: number): number;
  _validateGetIssueType(_0: number): BigInt;
  _validateGetInstance(_0: number): number;
  _validateGetInstanceRelated(_0: number): number;
  _validateGetEntity(_0: number): number;
  _validateGetAttr(_0: number): number;
  _validateGetAggrLevel(_0: number): number;
  _validateGetAggrIndArray(_0: number): number;
  _validateGetIssueLevel(_0: number): number;
  _validateGetDescription(_0: number): number;
  _initializeModellingInstance(_0: number, _1: number, _2: number, _3: number, _4: number): number;
  _finalizeModelling(_0: number, _1: number, _2: number, _3: number): number;
  _getInstanceInModelling(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number): number;
  _setVertexOffset(_0: number, _1: number, _2: number, _3: number): void;
  _setFormat(_0: number, _1: number, _2: number): void;
  _getConceptualFaceCnt(_0: number): number;
  _getConceptualFaceEx(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number, _6: number, _7: number, _8: number, _9: number, _10: number, _11: number): number;
  _createGeometryConversion(_0: number, _1: number): void;
  _convertInstance(_0: number): void;
  _initializeModellingInstanceEx(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number): number;
  _exportModellingAsOWL(_0: number, _1: number): void;
  _malloc(_0: number): number;
  _free(_0: number): void;
  ___set_stack_limits(_0: number, _1: number): void;
}

type EmbindString = ArrayBuffer|Uint8Array|Uint8ClampedArray|Int8Array|string;
export interface ClassHandle {
  isAliasOf(other: ClassHandle): boolean;
  delete(): void;
  deleteLater(): this;
  isDeleted(): boolean;
  // @ts-ignore - If targeting lower than ESNext, this symbol might not exist.
  [Symbol.dispose](): void;
  clone(): this;
}
export interface VectorString extends ClassHandle, Iterable<string> {
  push_back(_0: EmbindString): void;
  resize(_0: number, _1: EmbindString): void;
  size(): number;
  get(_0: number): string | undefined;
  set(_0: number, _1: EmbindString): boolean;
}

export interface VectorFloat extends ClassHandle, Iterable<number> {
  push_back(_0: number): void;
  resize(_0: number, _1: number): void;
  size(): number;
  get(_0: number): number | undefined;
  set(_0: number, _1: number): boolean;
}

export interface VectorInt32 extends ClassHandle, Iterable<number> {
  push_back(_0: number): void;
  resize(_0: number, _1: number): void;
  size(): number;
  get(_0: number): number | undefined;
  set(_0: number, _1: number): boolean;
}

export type ModelData = {
  modelIndex: number,
  name: EmbindString,
  Xmin: number,
  Xmax: number,
  Ymin: number,
  Ymax: number,
  Zmin: number,
  Zmax: number,
  boundingSphereDiameter: number,
  scaleFactor: number,
  geometriesCount: number
};

export interface VectorModelData extends ClassHandle, Iterable<ModelData> {
  push_back(_0: ModelData): void;
  resize(_0: number, _1: ModelData): void;
  size(): number;
  get(_0: number): ModelData | undefined;
  set(_0: number, _1: ModelData): boolean;
}

export type VertexData = {
  data: number,
  size: number
};

export type IndexData = {
  data: number,
  size: number,
  color: VectorFloat
};

export interface VectorIndexData extends ClassHandle, Iterable<IndexData> {
  push_back(_0: IndexData): void;
  resize(_0: number, _1: IndexData): void;
  size(): number;
  get(_0: number): IndexData | undefined;
  set(_0: number, _1: IndexData): boolean;
}

export type InstanceData = {
  id: number,
  visible: boolean,
  matrix: VectorFloat,
  parentId: number,
  childrenIds: VectorInt32
};

export interface VectorInstanceData extends ClassHandle, Iterable<InstanceData> {
  push_back(_0: InstanceData): void;
  resize(_0: number, _1: InstanceData): void;
  size(): number;
  get(_0: number): InstanceData | undefined;
  set(_0: number, _1: InstanceData): boolean;
}

export type ConceptualFaceData = {
  data: number,
  size: number,
  material: VectorFloat,
  transparency: number,
  texture: EmbindString
};

export interface VectorConceptualFaceData extends ClassHandle, Iterable<ConceptualFaceData> {
  push_back(_0: ConceptualFaceData): void;
  resize(_0: number, _1: ConceptualFaceData): void;
  size(): number;
  get(_0: number): ConceptualFaceData | undefined;
  set(_0: number, _1: ConceptualFaceData): boolean;
}

export type GeometryData = {
  vertices: VertexData,
  vertexSizeInBytes: number,
  conceptualFaces: VectorConceptualFaceData,
  conceptualFacesPolygons: VectorIndexData,
  conceptualFacesLines: VectorIndexData,
  conceptualFacesPoints: VectorIndexData,
  instances: VectorInstanceData
};

export type IfcGeometryData = {
  vertices: VertexData,
  vertexSizeInBytes: number,
  conceptualFaces: VectorConceptualFaceData,
  conceptualFacesPolygons: VectorIndexData,
  conceptualFacesLines: VectorIndexData,
  conceptualFacesPoints: VectorIndexData,
  instances: VectorInstanceData,
  expressId: number
};

export type PropertyData = {
  name: EmbindString,
  description: EmbindString,
  value: EmbindString
};

export interface VectorPropertyData extends ClassHandle, Iterable<PropertyData> {
  push_back(_0: PropertyData): void;
  resize(_0: number, _1: PropertyData): void;
  size(): number;
  get(_0: number): PropertyData | undefined;
  set(_0: number, _1: PropertyData): boolean;
}

export type PropertySetData = {
  name: EmbindString,
  properties: VectorPropertyData
};

export interface VectorPropertySetData extends ClassHandle, Iterable<PropertySetData> {
  push_back(_0: PropertySetData): void;
  resize(_0: number, _1: PropertySetData): void;
  size(): number;
  get(_0: number): PropertySetData | undefined;
  set(_0: number, _1: PropertySetData): boolean;
}

export type IfcEntityData = {
  sdaiEntity: number,
  name: EmbindString,
  attributes: VectorString,
  instances: VectorInt32,
  sdaiParentEntity: number,
  subTypes: VectorInt32
};

export interface VectorIfcEntityData extends ClassHandle, Iterable<IfcEntityData> {
  push_back(_0: IfcEntityData): void;
  resize(_0: number, _1: IfcEntityData): void;
  size(): number;
  get(_0: number): IfcEntityData | undefined;
  set(_0: number, _1: IfcEntityData): boolean;
}

interface EmbindModule {
  VectorString: {
    new(): VectorString;
  };
  VectorFloat: {
    new(): VectorFloat;
  };
  VectorInt32: {
    new(): VectorInt32;
  };
  VectorModelData: {
    new(): VectorModelData;
  };
  VectorIndexData: {
    new(): VectorIndexData;
  };
  VectorInstanceData: {
    new(): VectorInstanceData;
  };
  VectorConceptualFaceData: {
    new(): VectorConceptualFaceData;
  };
  VectorPropertyData: {
    new(): VectorPropertyData;
  };
  VectorPropertySetData: {
    new(): VectorPropertySetData;
  };
  VectorIfcEntityData: {
    new(): VectorIfcEntityData;
  };
  setWorld(_0: number, _1: number, _2: number, _3: number, _4: number, _5: number): void;
  loadModel(_0: EmbindString): ModelData;
  loadIFCModels(_0: VectorString): VectorModelData;
  unloadModels(): void;
  getVerticesPointer(): VertexData;
  getGeometryData(_0: number, _1: number): GeometryData;
  getInstanceBB(_0: number): VectorFloat;
  getInstanceName(_0: number): string;
  getDecorationModelsCount(): number;
  getDecorationModelData(_0: number): ModelData;
  getDecorationModelGeometryData(_0: number, _1: number): GeometryData;
  getDecorationInstanceName(_0: number): string;
  GetTreeTypeCnt(): number;
  GetTreeHeadHandle(_0: number): number;
  GetTreeItemName(_0: number): string;
  GetTreeItemDescription(_0: number): string;
  GetTreeChildCnt(_0: number): number;
  GetTreeChildHandle(_0: number, _1: number): number;
  TreeItemContainsVisibleItem(_0: number, _1: number): boolean;
  GetTreeItemOwnVisibleItem(_0: number): number;
  GetTreeItemVisibleItems(_0: number): VectorInt32;
  GetPropertySets(_0: number): VectorInt32;
  GetPropertySetName(_0: number): string;
  GetPropertySetDescription(_0: number): string;
  GetProperties(_0: number): VectorInt32;
  GetPropertyName(_0: number): string;
  GetPropertyDescription(_0: number): string;
  GetPropertyValue(_0: number): string;
  GetInstancePropertySets(_0: number): VectorString;
  GetInstanceProperties(_0: number, _1: number): VectorString;
  setProgressCallback(_0: any): void;
  requestAbort(): void;
  lazyLoadIfcModel(_0: EmbindString, _1: boolean): number;
  removeSdaiModelByInstance(_0: number): void;
  loadIfcInstances(_0: number): Promise<VectorInt32>;
  getIfcGeometryData(_0: number): Promise<IfcGeometryData>;
  getIfcPropertySetsByInstanceId(_0: number, _1: number): Promise<VectorPropertySetData>;
  getIfcPropertySetsByExpressId(_0: number, _1: number): Promise<VectorPropertySetData>;
  getIfcEntityData(_0: number): Promise<VectorIfcEntityData>;
}

export type MainModule = WasmModule & typeof RuntimeExports & EmbindModule;
export default function MainModuleFactory (options?: unknown): Promise<MainModule>;
