function twoSum(nums: number[], target: number): number[] {
    let diffMap = new Map<number, number>();
    for (let i = 0; i < nums.length; i++) {
        if (diffMap.has(nums[i])) {
            let j = diffMap.get(nums[i]);
            return [j, i];
        }
        let diff = target - nums[i];
        diffMap.set(diff, i);
    }
};